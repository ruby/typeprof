module TypeProf::Core
  class GlobalEnv
    def initialize
      @type_table = {}

      @static_eval_queue = []

      @run_queue = []
      @run_queue_set = Set.empty

      @pending_diagnostic_paths = Set.empty

      @mod_object = ModuleEntity.new([])
      @mod_object.inner_modules[:Object] = @mod_object

      @mod_basic_object = resolve_cpath([:BasicObject])
      @mod_class = resolve_cpath([:Class])
      @mod_module = resolve_cpath([:Module])

      @gvars = {}
      @mod_ary = resolve_cpath([:Array])
      @mod_hash = resolve_cpath([:Hash])
      @mod_range = resolve_cpath([:Range])
      @mod_str = resolve_cpath([:String])

      @cls_type = Type::Instance.new(self, @mod_class, [])
      @mod_type = Type::Instance.new(self, @mod_module, [])
      @obj_type = Type::Instance.new(self, resolve_cpath([:Object]), [])
      @nil_type = Type::Instance.new(self, resolve_cpath([:NilClass]), [])
      @true_type = Type::Instance.new(self, resolve_cpath([:TrueClass]), [])
      @false_type = Type::Instance.new(self, resolve_cpath([:FalseClass]), [])
      @str_type = Type::Instance.new(self, resolve_cpath([:String]), [])
      @int_type = Type::Instance.new(self, resolve_cpath([:Integer]), [])
      @float_type = Type::Instance.new(self, resolve_cpath([:Float]), [])
      @rational_type = Type::Instance.new(self, resolve_cpath([:Rational]), [])
      @complex_type = Type::Instance.new(self, resolve_cpath([:Complex]), [])
      @proc_type = Type::Instance.new(self, resolve_cpath([:Proc]), [])
      @symbol_type = Type::Instance.new(self, resolve_cpath([:Symbol]), [])
      @method_type = Type::Instance.new(self, resolve_cpath([:Method]), [])
      @set_type = Type::Instance.new(self, resolve_cpath([:Set]), [])
      @regexp_type = Type::Instance.new(self, resolve_cpath([:Regexp]), [])

      @bot_type = Type::Bot.new(self)

      # The vertex for a type argument that is not given. This must be shared:
      # a fresh vertex makes a different Instance type and a different edge on
      # every run, so a box that uses it is re-run forever.
      @untyped_arg = Source.new

      # The vertex for record keys, shared for the same reason as @untyped_arg
      @record_key = Source.new(@symbol_type)

      @run_count = 0
    end

    attr_reader :type_table

    attr_reader :mod_class, :mod_object, :mod_ary, :mod_hash, :mod_range, :mod_str
    attr_reader :cls_type, :mod_type
    attr_reader :obj_type, :nil_type, :true_type, :false_type, :str_type
    attr_reader :int_type, :float_type, :rational_type, :complex_type
    attr_reader :proc_type, :symbol_type, :method_type, :set_type, :regexp_type
    attr_reader :bot_type, :untyped_arg, :record_key

    def gen_ary_type(elem_vtx)
      Type::Instance.new(self, @mod_ary, [elem_vtx])
    end

    def gen_hash_type(key_vtx, val_vtx)
      Type::Instance.new(self, @mod_hash, [key_vtx, val_vtx])
    end

    def gen_range_type(elem_vtx)
      Type::Instance.new(self, @mod_range, [elem_vtx])
    end

    attr_accessor :run_count

    def each_direct_superclass(mod, singleton)
      while mod
        yield mod, singleton
        singleton, mod = get_superclass(singleton, mod)
      end
    end

    def each_superclass(mod, singleton, &blk)
      while mod
        # TODO: prepended modules
        yield mod, singleton
        if singleton
          each_extended_module(mod, &blk)
        else
          each_included_module(mod, &blk)
        end
        singleton, mod = get_superclass(singleton, mod)
      end
    end

    def each_included_module(mod, &blk)
      mod.included_modules.reverse_each do |_inc_decl, inc_mod|
        yield inc_mod, false
        each_included_module(inc_mod, &blk)
      end
    end

    def each_extended_module(mod, &blk)
      # An extended module contributes its instance methods (singleton = false)
      # as the receiver's singleton methods.
      mod.extended_modules.reverse_each do |_ext_decl, ext_mod|
        yield ext_mod, false
        each_included_module(ext_mod, &blk)
      end
    end

    def get_superclass(singleton, mod)
      super_mod = mod.superclass
      if super_mod
        return [singleton, super_mod]
      else
        if mod == @mod_basic_object
          if singleton
            return [false, @mod_class]
          else
            return nil
          end
        elsif mod == @mod_object
          # Unresolved while loading the core RBS; the Module fallback below would cycle
          return [singleton, @mod_basic_object]
        elsif mod == @mod_module && !singleton
          return nil
        else
          return [false, @mod_module]
        end
      end
    end

    def get_instance_type(mod, type_args, changes, base_ty_env, base_ty)
      ty_env = base_ty_env.dup
      if base_ty.is_a?(Type::Instance)
        base_ty.mod.type_params.zip(base_ty.args) do |(param, default_ty), arg|
          ty_env[param] = arg || (default_ty ? default_ty.covariant_vertex(self, changes, ty_env) : @untyped_arg)
        end
      elsif base_ty.is_a?(Type::Singleton)
        base_ty.mod.type_params&.each do |(param, default_ty)|
          ty_env[param] = default_ty ? default_ty.covariant_vertex(self, changes, ty_env) : @untyped_arg
        end
      end
      args = mod.type_params.zip(type_args).map do |(param, default_ty), arg|
        if changes
          (arg || default_ty)&.covariant_vertex(self, changes, ty_env) || @untyped_arg
        else
          @untyped_arg
        end
      end
      Type::Instance.new(self, mod, args)
    end

    def get_superclass_type(ty, changes, base_ty_env)
      singleton, super_mod = get_superclass(ty.is_a?(Type::Singleton), ty.mod)
      return unless super_mod

      if singleton
        Type::Singleton.new(self, super_mod)
      else
        get_instance_type(super_mod, ty.mod.superclass_type_args || [], changes, base_ty_env, ty)
      end
    end

    def add_static_eval_queue(change_type, arg)
      @static_eval_queue << [change_type, arg]
    end

    def define_all
      until @static_eval_queue.empty?
        change_type, arg = @static_eval_queue.shift
        case change_type
        when :inner_modules_changed
          arg[0].on_inner_modules_changed(self, arg[1])
        when :static_read_changed
          case arg
          when BaseStaticRead
            arg.on_scope_updated(self)
          when ScopedStaticRead
            arg.on_cbase_updated(self)
          else
            raise
          end
        when :parent_modules_changed
          arg.on_parent_modules_changed(self)
        else
          raise change_type.to_s
        end
      end
    end

    def add_run(obj)
      unless @run_queue_set.include?(obj)
        @run_queue << obj
        @run_queue_set << obj
      end
    end

    def run_all
      run_count = 0
      until @run_queue.empty?
        obj = @run_queue.shift
        @run_queue_set.delete(obj)
        unless obj.destroyed
          run_count += 1
          obj.run(self)
        end
      end
      @run_count += run_count
    end

    def process_diagnostic_paths
      processed_paths = []
      @pending_diagnostic_paths.each do |path|
        processed = yield path
        processed_paths << path if processed
      end
      processed_paths.each {|path| @pending_diagnostic_paths.delete(path) }
    end

    def add_diagnostic_path(path)
      @pending_diagnostic_paths << path unless @pending_diagnostic_paths.include?(path)
    end

    # just for validation
    def get_vertexes(vtxs)
      @mod_object.get_vertexes(vtxs)
      @gvars.each_value do |gvar_entity|
        vtxs << gvar_entity.vtx
      end
    end

    # classes and modules

    def resolve_cpath(cpath)
      mod = @mod_object
      raise unless cpath # annotation
      cpath.each do |cname|
        mod = mod.inner_modules[cname] ||= ModuleEntity.new(mod.cpath + [cname], mod)
        mod = follow_alias(mod)
      end
      mod
    end

    def follow_alias(mod)
      visited = nil
      while mod.alias_target
        visited ||= Set.empty
        break if visited.include?(mod) # cycle
        visited << mod
        mod = mod.alias_target
      end
      mod
    end

    # constants

    def resolve_const(cpath)
      mod = resolve_cpath(cpath[0..-2])
      mod.get_const(cpath[-1])
    end

    def resolve_method(cpath, singleton, mid)
      mod = resolve_cpath(cpath)
      mod.get_method(singleton, mid)
    end

    def resolve_gvar(name)
      @gvars[name] ||= ValueEntity.new
    end

    def resolve_ivar(cpath, singleton, name)
      # TODO: include はあとで考える
      mod = resolve_cpath(cpath)
      mod.get_ivar(singleton, name)
    end

    def resolve_cvar(cpath, name)
      # TODO: include はあとで考える
      mod = resolve_cpath(cpath)
      mod.get_cvar(name)
    end

    def resolve_type_alias(cpath, name)
      # TODO: include はあとで考える
      mod = resolve_cpath(cpath)
      mod.get_type_alias(name)
    end

    def load_core_rbs(raw_decls, position_encoding)
      file_context = FileContext.new(nil, position_encoding)
      lenv = LocalEnv.new(file_context, CRef::Toplevel, {}, [])
      decls = raw_decls.map do |raw_decl|
        AST.create_rbs_decl(raw_decl, lenv)
      end.compact

      decls += AST.parse_rbs("typeprof-rbs-shim.rbs", <<-RBS, position_encoding)
        class Exception
          include _Exception
        end
        class String
          include _ToS
          include _ToStr
        end
        class Array[Elem]
          include _ToAry[Elem]
          include _Each[Elem]
        end
        class Hash[K, V]
          include _Each[[K, V]]
        end
        class Object
          include Hash::_Key
        end
      RBS

      # Loading frequently used modules first will reduces constant resolution
      # which makes loading faster :-)
      critical_modules = [
        decls.find {|decl| decl.cpath == [:Object] },
        decls.find {|decl| decl.cpath == [:Module] },
        decls.find {|decl| decl.cpath == [:Numeric] },
        decls.find {|decl| decl.cpath == [:Integer] },
        decls.find {|decl| decl.cpath == [:String] },
        decls.find {|decl| decl.cpath == [:Array] },
        decls.find {|decl| decl.cpath == [:Hash] },
        decls.find {|decl| decl.cpath == [:Enumerator] },
      ]
      decls = critical_modules + (decls - critical_modules)

      decls.each {|decl| decl.define(self) }
      define_all
      decls.each {|decl| decl.install(self) }
      run_all
    end
  end

  class FileContext
    attr_reader :path, :comments, :position_encoding
    def initialize(path, position_encoding = nil, prism_source = nil, comments = nil)
      @path = path
      @position_encoding = position_encoding || Encoding::UTF_16LE
      @prism_source = prism_source
      @code_units_cache = nil
      @comments = comments
    end

    # Returns [start_column, end_column] for a Prism::Location, in the session-configured
    # position encoding. UTF-8 uses Prism's native byte columns directly (Prism's UTF-8
    # code_units_cache reports code points, not bytes — see LSP 3.17 spec).
    def column_offsets_for(prism_location)
      if @position_encoding == Encoding::UTF_8
        [prism_location.start_column, prism_location.end_column]
      else
        cache = code_units_cache
        [
          prism_location.cached_start_code_units_column(cache),
          prism_location.cached_end_code_units_column(cache),
        ]
      end
    end

    private

    def code_units_cache
      @code_units_cache ||= @prism_source&.code_units_cache(@position_encoding)
    end
  end

  class LocalEnv
    def initialize(file_context, cref, locals, return_boxes, forward_args = nil, sig_type_params: nil)
      @file_context = file_context
      @cref = cref
      @locals = locals
      @return_boxes = return_boxes
      @break_vtx = nil
      @next_boxes = []
      @ivar_narrowings = {}
      @strict_const_scope = false
      @forward_args = forward_args
      @module_function_mids = []
      @shadowed_vars = {}
      # [cpath, names] of the type parameters of the enclosing RBS declaration
      @sig_type_params = sig_type_params
    end

    attr_reader :file_context, :cref, :locals, :return_boxes, :break_vtx, :next_boxes, :strict_const_scope, :sig_type_params, :module_function_mids
    attr_accessor :module_function, :forward_args, :shadowed_vars

    def path = @file_context&.path
    def code_range_from_node(node)
      TypeProf::CodeRange.from_node(node, @file_context)
    end

    # `module_function :foo` defines a singleton method in addition to the instance method.
    # `module_function` without arguments is not checked, because it does not affect `attr_*`.
    def singletons_for(singleton, mid)
      !singleton && @module_function_mids.include?(mid) ? [false, true] : [singleton]
    end

    def new_var(name, node)
      @locals[name] = Vertex.new(node)
    end

    def set_var(name, vtx)
      @locals[name] = vtx
    end

    def get_var(name)
      @locals[name] || raise("#{ name }")
    end

    # A bare `super` passes the variables of the method, not the block
    # parameters that shadow them
    def get_method_var(name)
      @shadowed_vars[name] || get_var(name)
    end

    def exist_var?(name)
      !!@locals[name]
    end

    def add_return_box(box)
      @return_boxes << box
    end

    def add_next_box(box)
      @next_boxes << box
    end

    def get_break_vtx
      @break_vtx ||= Vertex.new(:break_vtx)
    end

    def with_new_break_vtx
      previous_break_vtx = @break_vtx
      @break_vtx = Vertex.new(:break_vtx)
      yield
    ensure
      @break_vtx = previous_break_vtx
    end

    def push_ivar_narrowing(name, narrowing)
      raise unless narrowing.is_a?(Narrowing::Constraint)
      (@ivar_narrowings[name] ||= []) << narrowing
    end

    def pop_ivar_narrowing(name)
      (@ivar_narrowings[name] ||= []).pop
    end

    def apply_ivar_narrowing(genv, node, name, vtx)
      if @ivar_narrowings[name] && !@ivar_narrowings[name].empty?
        # Apply all accumulated narrowings in order
        @ivar_narrowings[name].each do |narrowing|
          vtx = narrowing.narrow(genv, node, vtx)
        end
        return vtx
      end
      vtx
    end

    def use_strict_const_scope
      @strict_const_scope = true
      yield
    ensure
      @strict_const_scope = false
    end
  end

  class CRef
    # in_method: whether this is inside a method body, which a define_method
    # block is even though its method name (mid) is not known
    def initialize(cpath, scope_level, mid, outer, in_method: !mid.nil?)
      @cpath = cpath
      @scope_level = scope_level
      @mid = mid
      @outer = outer
      @in_method = in_method
    end

    attr_reader :cpath, :scope_level, :mid, :outer, :in_method

    def get_self(genv)
      case @scope_level
      when :instance
        mod = genv.resolve_cpath(@cpath || [])
        type_params = mod.type_params.map {|(_name, _default_ty)| genv.untyped_arg } # TODO: better support
        ty = Type::Instance.new(genv, mod, type_params)
        Source.new(ty)
      when :class
        Source.new(Type::Singleton.new(genv, genv.resolve_cpath(@cpath || [])))
      else
        Source.new()
      end
    end

    Toplevel = self.new([], :instance, nil, nil)
  end
end
