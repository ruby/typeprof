module TypeProf::Core
  class AST
    class Node
      def initialize(raw_node, lenv)
        @raw_node = raw_node
        @lenv = lenv
        @prev_node = nil
        @static_ret = nil
        @ret = nil

        @changes = ChangeSet.new(self, nil)
        @diagnostics = Set::EMPTY
      end

      attr_reader :lenv
      attr_reader :prev_node
      attr_reader :static_ret
      attr_reader :ret
      attr_reader :changes
      attr_reader :diagnostics

      def subnodes = {}
      def attrs = {}

      #: { (TypeProf::Core::AST::Node) -> void } -> nil
      def each_subnode
        queue = subnodes.values

        until queue.empty?
          subnode = queue.shift
          next unless subnode

          case subnode
          when AST::Node
            yield subnode
          when Array
            queue.unshift(*subnode)
          when Hash
            queue.unshift(*subnode.values)
          else
            raise subnode.class.to_s
          end
        end
      end

      def traverse(&blk)
        yield :enter, self
        each_subnode do |subnode|
          subnode.traverse(&blk)
        end
        yield :leave, self
      end

      def code_range
        if @raw_node
          @lenv.code_range_from_node(@raw_node)
        else
          pp self
          raise
        end
      end

      def define(genv)
        @static_ret = define0(genv)
      end

      def define_copy(genv)
        @lenv = (@prev_node || raise).lenv
        each_subnode do |subnode|
          subnode.define_copy(genv)
        end
        @prev_node.instance_variable_set(:@reused, true)
        @static_ret = (@prev_node || raise).static_ret
      end

      def define0(genv)
        each_subnode do |subnode|
          subnode.define(genv)
        end
        return nil
      end

      def undefine(genv)
        unless @reused
          undefine0(genv)
        end
      end

      def undefine0(genv)
        each_subnode do |subnode|
          subnode.undefine(genv)
        end
      end

      #: (TypeProf::Core::GlobalEnv) -> TypeProf::Core::BasicVertex
      def install(genv)
        @ret = install0(genv)
        @changes.reinstall(genv)
        @ret
      end

      def install_copy(genv)
        @changes.copy_from((@prev_node || raise).changes)
        @changes.reuse(self)
        (@prev_node || raise).diagnostics.each do |diag|
          diag.reuse(self)
          @diagnostics = Set.empty if @diagnostics.equal?(Set::EMPTY)
          @diagnostics << diag
        end
        each_subnode do |subnode|
          subnode.install_copy(genv)
        end
        @ret = (@prev_node || raise).ret
      end

      #: (TypeProf::Core::GlobalEnv) -> untyped
      def install0(_)
        raise "should override"
      end

      # Counterpart of install/install0 for pattern position; reuses the install
      # machinery so @changes is reconciled the same way during incremental analysis.
      def install_pattern(genv, subject)
        @ret = install_pattern0(genv, subject)
        @changes.reinstall(genv)
        @ret
      end

      # By default a pattern behaves as a plain expression, ignoring the matched value.
      def install_pattern0(genv, subject)
        install0(genv)
      end

      def uninstall(genv)
        @changes.reinstall(genv)
        each_subnode do |subnode|
          subnode.uninstall(genv)
        end
      end

      def narrowings
        Narrowing::EmptyNarrowings
      end

      def add_diagnostic(diag)
        @diagnostics = Set.empty if @diagnostics.equal?(Set::EMPTY)
        @diagnostics << diag
      end

      def remove_diagnostic(diag)
        @diagnostics.delete(diag) unless @diagnostics.equal?(Set::EMPTY)
      end

      def diff(prev_node)
        if prev_node.is_a?(self.class) && attrs.all? {|key, attr| attr == prev_node.send(key) }
          raise unless prev_node # annotation
          s1 = subnodes
          s2 = prev_node.subnodes
          return if s1.keys != s2.keys
          s1.each do |key, subnode|
            prev_subnode = s2[key]
            if subnode && prev_subnode
              subnode = [subnode] if subnode.is_a?(AST::Node)
              prev_subnode = [prev_subnode] if prev_subnode.is_a?(AST::Node)
              return if subnode.size != prev_subnode.size
              subnode.zip(prev_subnode) do |subnode0, prev_subnode0|
                next if subnode0 == nil && prev_subnode0 == nil
                subnode0.diff(prev_subnode0)
                return unless subnode0.prev_node
              end
            else
              return if subnode != prev_subnode
            end
          end
          @prev_node = prev_node
        end
      end

      def retrieve_at(pos, &blk)
        if code_range.include?(pos)
          each_subnode do |subnode|
            subnode.retrieve_at(pos, &blk)
          end
          yield self
        end
      end

      def boxes(key)
        @changes.boxes.each do |(k, *), box|
          # TODO: make it recursive
          box.changes.boxes.each do |(k, *), box|
            yield box if k == key
          end
          yield box if k == key
        end
      end

      def each_diagnostic(genv, &blk)
        @diagnostics.each(&blk)
        each_subnode do |subnode|
          subnode.each_diagnostic(genv, &blk)
        end
      end

      def get_vertexes(vtxs)
        return if @reused
        @changes.boxes.each_value do |box|
          vtxs << box.ret
        end
        vtxs << @ret
        each_subnode do |subnode|
          subnode.get_vertexes(vtxs)
        end
      end

      def modified_vars(tbl, vars)
        each_subnode do |subnode|
          subnode.modified_vars(tbl, vars)
        end
      end

      # Where a diagnostic about the value this node yields is placed: a node
      # with a body points at the body's last statement, the rest at itself.
      def ret_code_range = code_range

      def install_multi_targets(genv, multi_targets, positionals, lenv)
        multi_targets.each do |idx, raw_multi_target|
          param_vtx = positionals[idx]
          lefts = raw_multi_target.lefts.map do |n|
            lenv.new_var(n.is_a?(Prism::MultiTargetNode) ? nil : n.name, self)
          end
          @changes.add_masgn_box(genv, param_vtx, lefts, nil, nil)
        end
      end

      def pretty_print_instance_variables
        super() - [:@raw_node, :@lenv, :@prev_node, :@static_ret, :@changes]
      end
    end

    class ProgramNode < Node
      def initialize(raw_node, lenv, ignore_ranges: [])
        super(raw_node, lenv)

        @tbl = raw_node.locals
        @ignore_ranges = ignore_ranges
        raw_body = raw_node.statements

        @body = AST.create_node(raw_body, lenv, false)
      end

      attr_reader :tbl, :ignore_ranges, :body

      def subnodes = { body: }
      def attrs = { tbl: }

      def each_diagnostic(genv, &blk)
        return super if @ignore_ranges.empty?
        super(genv) do |diag|
          line = diag.code_range&.first&.lineno
          next if line && @ignore_ranges.any? { |r| r.cover?(line) }
          blk.call(diag)
        end
      end

      def install0(genv)
        @tbl.each {|var| @lenv.locals[var] = Source.new(genv.nil_type) }
        @lenv.locals[:"*self"] = lenv.cref.get_self(genv)

        # for toplevel return
        @body.lenv.locals[:"*expected_method_ret"] = Vertex.new(self)
        @body.install(genv)
      end
    end

    class DummyNilNode < Node
      def initialize(code_range, lenv)
        @code_range = code_range
        super(nil, lenv)
      end

      def code_range
        @code_range
      end

      def install0(genv)
        Source.new(genv.nil_type)
      end
    end

    class DummyRHSNode < Node
      def initialize(code_range, lenv)
        @code_range = code_range
        super(nil, lenv)
      end

      def code_range
        @code_range
      end

      def install0(_)
        Vertex.new(self)
      end
    end

    class DummySymbolNode
      def initialize(sym, code_range, ret)
        @sym = sym
        @code_range = code_range
        @ret = ret
      end

      attr_reader :lenv, :prev_node, :code_range, :ret

      def boxes(_)
        []
      end
    end
  end
end
