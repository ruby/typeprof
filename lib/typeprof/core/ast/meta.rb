module TypeProf::Core
  class AST
    class IncludeMetaNode < Node
      def initialize(raw_node, lenv)
        super(raw_node, lenv)
        # TODO: error for splat
        @args = raw_node.arguments.arguments.map do |raw_arg|
          next if raw_arg.is_a?(Prism::SplatNode)
          lenv.use_strict_const_scope do
            AST.create_node(raw_arg, lenv)
          end
        end.compact
        # TODO: error for non-LIT
        # TODO: fine-grained hover
      end

      attr_reader :args

      def subnodes = { args: }

      def define0(genv)
        mod = genv.resolve_cpath(@lenv.cref.cpath)
        # `include A, B` is equivalent to `include B; include A`
        @args.reverse_each do |arg|
          arg.define(genv)
          if arg.static_ret
            arg.static_ret.followers << mod
            mod.add_include_def(genv, arg)
          end
        end
      end

      def undefine0(genv)
        mod = genv.resolve_cpath(@lenv.cref.cpath)
        @args.each do |arg|
          if arg.static_ret
            mod.remove_include_def(genv, arg)
          end
          arg.undefine(genv)
        end
        super(genv)
      end

      def install0(genv)
        @args.each {|arg| arg.install(genv) }
        Source.new
      end
    end

    class PrependMetaNode < Node
      def initialize(raw_node, lenv)
        super(raw_node, lenv)
        # TODO: error for splat
        @args = raw_node.arguments.arguments.map do |raw_arg|
          next if raw_arg.is_a?(Prism::SplatNode)
          lenv.use_strict_const_scope do
            AST.create_node(raw_arg, lenv)
          end
        end.compact
        # TODO: error for non-LIT
        # TODO: fine-grained hover
      end

      attr_reader :args

      def subnodes = { args: }

      def define0(genv)
        mod = genv.resolve_cpath(@lenv.cref.cpath)
        # `prepend A, B` is equivalent to `prepend B; prepend A`
        @args.reverse_each do |arg|
          arg.define(genv)
          if arg.static_ret
            arg.static_ret.followers << mod
            mod.add_prepend_def(genv, arg)
          end
        end
      end

      def undefine0(genv)
        mod = genv.resolve_cpath(@lenv.cref.cpath)
        @args.each do |arg|
          if arg.static_ret
            mod.remove_prepend_def(genv, arg)
          end
          arg.undefine(genv)
        end
        super(genv)
      end

      def install0(genv)
        @args.each {|arg| arg.install(genv) }
        Source.new
      end
    end

    class ExtendMetaNode < Node
      def initialize(raw_node, lenv)
        super(raw_node, lenv)
        # TODO: error for splat
        @args = raw_node.arguments.arguments.map do |raw_arg|
          next if raw_arg.is_a?(Prism::SplatNode)
          lenv.use_strict_const_scope do
            AST.create_node(raw_arg, lenv)
          end
        end.compact
        # TODO: error for non-LIT
        # TODO: fine-grained hover
      end

      attr_reader :args

      def subnodes = { args: }

      def define0(genv)
        mod = genv.resolve_cpath(@lenv.cref.cpath)
        # `extend A, B` is equivalent to `extend B; extend A`
        @args.reverse_each do |arg|
          arg.define(genv)
          if arg.static_ret
            arg.static_ret.followers << mod
            mod.add_extend_def(genv, arg)
          end
        end
      end

      def undefine0(genv)
        mod = genv.resolve_cpath(@lenv.cref.cpath)
        @args.each do |arg|
          if arg.static_ret
            mod.remove_extend_def(genv, arg)
          end
          arg.undefine(genv)
        end
        super(genv)
      end

      def install0(genv)
        @args.each {|arg| arg.install(genv) }
        Source.new
      end
    end

    class AttrReaderMetaNode < Node
      def initialize(raw_node, lenv)
        super(raw_node, lenv)
        @singleton = lenv.cref.scope_level == :metaclass
        @args = []
        raw_node.arguments.arguments.each do |raw_arg|
          @args << raw_arg.value.to_sym if raw_arg.type == :symbol_node
        end
        # TODO: error for non-LIT
        # TODO: fine-grained hover
      end

      attr_reader :singleton, :args

      def attrs = { singleton:, args: }

      def req_positionals = []
      def opt_positionals = []
      def post_positionals = []
      def rest_positionals = nil
      def req_keywords = []
      def opt_keywords = []
      def rest_keywords = nil
      def no_keywords = false

      def mname_code_range(name)
        idx = @args.index(name.to_sym) # TODO: support string args
        node = @raw_node.arguments.arguments[idx].location
        @lenv.code_range_from_node(node)
      end

      def install0(genv)
        @args.each do |arg|
          ivar_name = :"@#{ arg }"
          @lenv.singletons_for(@singleton, arg).each do |singleton|
            ivar_box = @changes.add_ivar_read_box(genv, @lenv.cref.cpath, singleton, ivar_name)
            ret_box = @changes.add_escape_box(genv, ivar_box.ret)
            @changes.add_method_def_box(genv, @lenv.cref.cpath, singleton, arg, FormalArguments::Empty, [ret_box])
          end
        end
        Source.new
      end
    end

    class AttrWriterMetaNode < Node
      def initialize(raw_node, lenv)
        super(raw_node, lenv)
        @singleton = lenv.cref.scope_level == :metaclass
        @args = []
        raw_node.arguments.arguments.each do |raw_arg|
          @args << raw_arg.value.to_sym if raw_arg.type == :symbol_node
        end
      end

      attr_reader :singleton, :args

      def attrs = { singleton:, args: }

      def writers
        @args.flat_map {|arg| @lenv.singletons_for(@singleton, :"#{ arg }=").map {|singleton| [singleton, arg] } }
      end

      # Interface expected by MethodDefBox
      def req_keywords = []
      def opt_keywords = []
      def rest_keywords = nil
      def no_keywords = false

      def mname_code_range(name)
        idx = @args.index(name.to_s.delete_suffix("=").to_sym)
        node = @raw_node.arguments.arguments[idx].location
        @lenv.code_range_from_node(node)
      end

      def define0(genv)
        writers.map do |singleton, arg|
          mod = genv.resolve_ivar(lenv.cref.cpath, singleton, :"@#{ arg }")
          mod.add_def(self)
          mod
        end
      end

      def define_copy(genv)
        writers.map do |singleton, arg|
          mod = genv.resolve_ivar(lenv.cref.cpath, singleton, :"@#{ arg }")
          mod.add_def(self)
          mod.remove_def(@prev_node)
          mod
        end
        super(genv)
      end

      def undefine0(genv)
        writers.each do |singleton, arg|
          mod = genv.resolve_ivar(lenv.cref.cpath, singleton, :"@#{ arg }")
          mod.remove_def(self)
        end
      end

      def install0(genv)
        writers.zip(@static_ret) do |(singleton, arg), ive|
          vtx = Vertex.new(self)
          @changes.add_edge(genv, vtx, ive.vtx)
          ret_box = @changes.add_escape_box(genv, vtx)
          f_args = FormalArguments.new([vtx], [], nil, [], [], [], nil, nil)
          @changes.add_method_def_box(genv, @lenv.cref.cpath, singleton, :"#{ arg }=", f_args, [ret_box])
        end
        Source.new
      end
    end

    class AttrAccessorMetaNode < Node
      def initialize(raw_node, lenv)
        super(raw_node, lenv)
        @singleton = lenv.cref.scope_level == :metaclass
        @args = []
        raw_node.arguments.arguments.each do |raw_arg|
          @args << raw_arg.value.to_sym if raw_arg.type == :symbol_node
        end
        # TODO: error for non-LIT
        # TODO: fine-grained hover
      end

      attr_reader :singleton, :args

      def attrs = { singleton:, args: }

      def writers
        @args.flat_map {|arg| @lenv.singletons_for(@singleton, :"#{ arg }=").map {|singleton| [singleton, arg] } }
      end

      # Interface expected by MethodDefBox
      def req_keywords = []
      def opt_keywords = []
      def rest_keywords = nil
      def no_keywords = false

      def mname_code_range(name)
        idx = @args.index(name.to_s.delete_suffix("=").to_sym) # TODO: support string args
        node = @raw_node.arguments.arguments[idx].location
        @lenv.code_range_from_node(node)
      end

      def define0(genv)
        writers.map do |singleton, arg|
          mod = genv.resolve_ivar(lenv.cref.cpath, singleton, :"@#{ arg }")
          mod.add_def(self)
          mod
        end
      end

      def define_copy(genv)
        writers.map do |singleton, arg|
          mod = genv.resolve_ivar(lenv.cref.cpath, singleton, :"@#{ arg }")
          mod.add_def(self)
          mod.remove_def(@prev_node)
          mod
        end
        super(genv)
      end

      def undefine0(genv)
        writers.each do |singleton, arg|
          mod = genv.resolve_ivar(lenv.cref.cpath, singleton, :"@#{ arg }")
          mod.remove_def(self)
        end
      end

      def install0(genv)
        @args.each do |arg|
          ivar_name = :"@#{ arg }"
          @lenv.singletons_for(@singleton, arg).each do |singleton|
            ivar_box = @changes.add_ivar_read_box(genv, @lenv.cref.cpath, singleton, ivar_name)
            ret_box = @changes.add_escape_box(genv, ivar_box.ret)
            @changes.add_method_def_box(genv, @lenv.cref.cpath, singleton, arg, FormalArguments::Empty, [ret_box])
          end

          @lenv.singletons_for(@singleton, :"#{ arg }=").each do |singleton|
            ivar_box = @changes.add_ivar_read_box(genv, @lenv.cref.cpath, singleton, ivar_name)
            ret_box = @changes.add_escape_box(genv, ivar_box.ret)
            vtx = Vertex.new(self)
            @changes.add_edge(genv, vtx, genv.resolve_ivar(@lenv.cref.cpath, singleton, ivar_name).vtx)
            f_args = FormalArguments.new([vtx], [], nil, [], [], [], nil, nil)
            @changes.add_method_def_box(genv, @lenv.cref.cpath, singleton, :"#{ arg }=", f_args, [ret_box])
          end
        end
        Source.new
      end
    end
    class ModuleFunctionMetaNode < Node
      def initialize(raw_node, lenv)
        super(raw_node, lenv)
        @args = []
        if raw_node.arguments
          raw_node.arguments.arguments.each do |raw_arg|
            raw_arg = raw_arg.expression if raw_arg.is_a?(Prism::SplatNode)
            arg = AST.create_node(raw_arg, lenv)
            case arg
            when SymbolNode
              lenv.module_function_mids << arg.lit
            when DefNode
              lenv.module_function_mids << arg.mid
            end
            @args << arg
          end
        else
          lenv.module_function = true
        end
      end

      attr_reader :args

      def subnodes = { args: }

      def install0(genv)
        @args.each {|arg| arg.install(genv) }
        Source.new
      end
    end

    class StructNewNode < Node
      def initialize(raw_node, members, kind, lenv)
        super(raw_node, lenv)
        case raw_node.type
        when :constant_write_node
          @static_cpath = lenv.cref.cpath + [raw_node.name]
        when :constant_path_write_node
          @static_cpath = AST.parse_cpath(raw_node.target, lenv.cref)
        else
          raise
        end
        @members = members
        @kind = kind # :struct or :data

        # Parse block body if present (Struct.new(:foo) do ... end)
        raw_value = raw_node.value
        if raw_value.block && raw_value.block.type == :block_node && raw_value.block.body
          ncref = CRef.new(@static_cpath, :instance, nil, lenv.cref)
          nlenv = LocalEnv.new(lenv.file_context, ncref, {}, [])
          @block_body = AST.create_node(raw_value.block.body, nlenv)
        end
      end

      attr_reader :static_cpath, :members, :kind, :block_body

      # Not a valid constant name, so no Ruby code can refer to it
      BASE_CNAME = :"<struct base>"

      def struct_base_cpath = @static_cpath + [BASE_CNAME]

      def subnodes = { block_body: }
      def attrs = { static_cpath:, members:, kind: }

      # Interface expected by MethodDefBox
      def req_positionals = []
      # Struct.new(:x).new is valid, so every member is optional
      def opt_positionals = @kind == :struct ? @members : []
      def rest_positionals = nil
      def post_positionals = []
      def req_keywords = @kind == :data ? @members : []
      def opt_keywords = []
      def rest_keywords = nil
      def no_keywords = @kind == :struct

      def define0(genv)
        mod = genv.resolve_cpath(@static_cpath)
        # add_module_def internally calls get_const(name).add_def(self)
        cdef = mod.add_module_def(genv, self)
        genv.resolve_cpath(struct_base_cpath).add_module_def(genv, self)
        @members.each do |member|
          ive = genv.resolve_ivar(struct_base_cpath, false, member)
          ive.add_def(self)
        end
        if @kind == :struct
          # Struct.[] calls the receiver's initialize, like Class#new
          me = genv.resolve_method(struct_base_cpath, true, :[])
          unless me.builtin
            me.builtin = Builtin.new(genv).method(:class_new)
            # Unlike a method definition, a builtin does not notify the calls itself
            me.add_run_all_method_call_boxes(genv)
          end
        end
        @block_body.define(genv) if @block_body
        cdef
      end

      def define_copy(genv)
        mod = genv.resolve_cpath(@static_cpath)
        mod.add_module_def(genv, self)
        mod.remove_module_def(genv, @prev_node)
        base = genv.resolve_cpath(struct_base_cpath)
        base.add_module_def(genv, self)
        base.remove_module_def(genv, @prev_node)
        @members.each do |member|
          ive = genv.resolve_ivar(struct_base_cpath, false, member)
          ive.add_def(self)
          ive.remove_def(@prev_node)
        end
        super(genv)
      end

      def undefine0(genv)
        mod = genv.resolve_cpath(@static_cpath)
        mod.remove_module_def(genv, self)
        base = genv.resolve_cpath(struct_base_cpath)
        base.remove_module_def(genv, self)
        @members.each do |member|
          ive = genv.resolve_ivar(struct_base_cpath, false, member)
          ive.remove_def(self)
        end
        # On an update, the new node has already set the builtin
        if base.module_defs.to_a.none? { _1.kind == :struct }
          me = genv.resolve_method(struct_base_cpath, true, :[])
          me.builtin = nil
          me.add_run_all_method_call_boxes(genv)
        end
        @block_body.undefine(genv) if @block_body
      end

      def install0(genv)
        # Register the class singleton type as the constant value
        mod_val = Source.new(Type::Singleton.new(genv, genv.resolve_cpath(@static_cpath)))
        if @static_cpath
          @changes.add_edge(genv, mod_val, @static_ret.vtx)
        end

        cpath = struct_base_cpath
        @members.each do |member|
          # Use bare `:member` (not `:@member`) so the slot can't collide with a
          # user-written @member ivar — Struct/Data fields are not real ivars.
          ivar_box = @changes.add_ivar_read_box(genv, cpath, false, member)
          ret_box = @changes.add_escape_box(genv, ivar_box.ret)
          @changes.add_method_def_box(genv, cpath, false, member, FormalArguments::Empty, [ret_box])

          if @kind == :struct
            # attr_writer (Struct only, Data is frozen)
            ive = genv.resolve_ivar(cpath, false, member)
            vtx = Vertex.new(self)
            @changes.add_edge(genv, vtx, ive.vtx)
            writer_ret = @changes.add_escape_box(genv, vtx)
            f_args = FormalArguments.new([vtx], [], nil, [], [], [], nil, nil)
            @changes.add_method_def_box(genv, cpath, false, :"#{ member }=", f_args, [writer_ret])
          end
        end

        # initialize
        init_vtxs = @members.map do |member|
          ive = genv.resolve_ivar(cpath, false, member)
          vtx = Vertex.new(self)
          @changes.add_edge(genv, vtx, ive.vtx)
          vtx
        end
        init_ret = @changes.add_escape_box(genv, Source.new(genv.nil_type))
        if @kind == :struct
          init_f_args = FormalArguments.new([], init_vtxs, nil, [], [], [], nil, nil)
        else
          # Data.define uses keyword arguments
          init_f_args = FormalArguments.new([], [], nil, [], init_vtxs, [], nil, nil)
        end
        @changes.add_method_def_box(genv, cpath, false, :initialize, init_f_args, [init_ret])

        # Install block body (additional method definitions)
        if @block_body
          @block_body.lenv.locals[:"*self"] = @block_body.lenv.cref.get_self(genv)
          @block_body.install(genv)
        end

        mod_val
      end
    end
  end
end
