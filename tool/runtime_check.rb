# Checks the analysis against what Ruby does when it runs a scenario.
#
# RuntimeCheck::Tracer runs each scenario's Ruby files and records the
# arguments and return values of the methods defined in them, and which calls
# returned. Then:
#
# - Every recorded value must be of the type that TypeProf infers for the
#   parameter or the return value.
# - A diagnostic that says Ruby raises an error must not be on a call that
#   returned.
#
# It reports only what is surely wrong: a type that this tool does not
# understand accepts anything, and an overload of a different shape is skipped.
#
# The violations that exist now are in the known list. Run with --update-known
# on the Ruby version of CI to rewrite it.
#
# Usage:
#   bundle exec ruby tool/runtime_check.rb [--update-known]

require "fileutils"
require "tmpdir"
require_relative "scenario_check"

module RuntimeCheck
  class Checker
    # Diagnostics about code that Ruby runs without an error.
    NOT_RUNTIME_ERRORS = [/\Aexpected: /, /\Ablock is not expected\z/]
    # Diagnostics that may be about a declared type.
    DECLARED_TYPE_ERRORS = ["wrong type of arguments", "failed to resolve overloads"]

    def initialize(scenario, service)
      @scenario = scenario
      @service = service
      # A violation found twice, such as in two calls, is reported once.
      @violations = {}
    end

    # Returns the violations as [{ key:, message: }].
    def run
      check
      @violations.map {|key, message| { key:, message: } }
    end

    private

    def check
      # The files as they are after the last update
      files = ScenarioCheck.parse_updates(@scenario).to_h
      rb_files = files.keys.select {|path| path.end_with?(".rb") }
      files.each do |path, code|
        violation("#{ path } does not parse") unless @service.update_file(path, code)
      end
      trace = Trace.record(files, rb_files)
      return violation("the program did not stop in #{ Trace::TIMEOUT }s") unless trace
      violation("the program was stopped as it ran too long") if trace.truncated?

      # Ruby does not enforce a declared type, so a value may differ from it.
      declared = declares_types?(files)
      check_calls(trace, rb_files) unless declared
      rb_files.each {|path| check_diagnostics(path, files[path], trace, declared) }
    # A crash is listed like a mismatch. SystemStackError is not a StandardError.
    rescue StandardError, SystemStackError => e
      violation("error #{ e.class }", "#{ e.class }: #{ e.message }\n#{ e.backtrace.first(3).join("\n") }")
    end

    # `#:` starts an inline RBS annotation.
    def declares_types?(files)
      files.any? {|path, code| path.end_with?(".rbs") || code.match?(/^\s*#:/) }
    end

    def check_calls(trace, rb_files)
      sigs = Signatures.new(rb_files.map { @service.dump_declarations(_1) })
      trace.calls.each do |key, calls|
        funcs = sigs[key] or next
        calls.each do |call|
          call.each_mismatch(funcs) {|msg| violation("#{ key } #{ msg }") }
        end
      end
    end

    def check_diagnostics(path, code, trace, declared)
      lines = code.lines
      @service.diagnostics(path) do |diag|
        next if NOT_RUNTIME_ERRORS.any? { diag.msg.match?(_1) }
        next if declared && DECLARED_TYPE_ERRORS.include?(diag.msg)
        first, last = diag.code_range.first, diag.code_range.last
        lineno = first.lineno
        line = lines[lineno - 1]
        source = line[first.column...last.column]
        # The tracer cannot tell two calls of the same method on a line.
        next if line.scan(source).size > 1
        # The source of a call such as `foo.bar = 1` is not the method name.
        name = diag.msg[/\Aundefined method: .*#(.+)/, 1] || source
        violation("#{ path }:#{ lineno }: #{ diag.msg }") if trace.returned?(path, lineno, name.to_sym)
      end
    end

    def violation(key, message = key)
      @violations["#{ @scenario }: #{ key }"] ||= "#{ @scenario }: #{ message }"
    end
  end

  # What Tracer recorded when it ran the files.
  class Trace
    TRACER = File.expand_path("runtime_check/tracer.rb", __dir__)
    # For a program that waits or loops on one line, which the tracer cannot stop.
    TIMEOUT = 60

    # Returns nil if the program did not stop in TIMEOUT.
    def self.record(files, rb_files)
      Dir.mktmpdir("runtime_check") do |dir|
        files.each do |path, code|
          FileUtils.mkdir_p(File.dirname(File.join(dir, path)))
          File.write(File.join(dir, path), code)
        end
        out = File.join(dir, "trace.bin")
        err = File.join(dir, "trace.err")
        pid = spawn(RbConfig.ruby, "-W0", TRACER, out, *rb_files, chdir: dir, in: File::NULL, out: File::NULL, err:)
        unless Process.detach(pid).join(TIMEOUT)
          Process.kill(:KILL, pid)
          return nil
        end
        raise "the tracer failed: #{ File.read(err) }" unless File.exist?(out)
        new(Marshal.load(File.binread(out)))
      end
    end

    def initialize(data)
      @data = data
    end

    def calls = @data[:calls].transform_values {|records| records.map { Call.new(_1) } }
    def truncated? = @data[:truncated]

    # False if anything raised on the line, as a call in a loop may do both.
    def returned?(path, lineno, name)
      @data[:returned].include?([path, lineno, name]) && !@data[:raised].include?([path, lineno])
    end
  end

  # A value as RuntimeCheck::Tracer#describe records it.
  class Value
    def initialize(desc)
      @desc = desc
    end

    # Whether the value may be of type `ty`. An unhandled type accepts anything.
    def of_type?(ty)
      case ty
      when RBS::Types::Bases::Nil then class_name == "NilClass"
      when RBS::Types::Bases::Bool then %w[TrueClass FalseClass].include?(class_name)
      when RBS::Types::Bases::Bottom then false
      when RBS::Types::Optional then class_name == "NilClass" || of_type?(ty.type)
      when RBS::Types::Union then ty.types.any? { of_type?(_1) }
      when RBS::Types::Literal then @desc.key?(:literal) && @desc[:literal] == ty.literal
      when RBS::Types::ClassSingleton then @desc[:module] && named?(ty.name, @desc[:module])
      when RBS::Types::Tuple then of_tuple?(ty)
      when RBS::Types::Record then of_record?(ty)
      when RBS::Types::ClassInstance then of_class_instance?(ty)
      else true
      end
    end

    def to_s
      return "singleton(#{ @desc[:module][0] })" if @desc[:module]
      case class_name
      when "NilClass", "TrueClass", "FalseClass", "Symbol" then @desc[:literal].inspect
      when "Array" then all_recorded?(:elems) ? "[#{ elems.join(", ") }]" : "Array"
      when "Hash" then all_recorded?(:pairs) ? "{ #{ pairs.map { "#{ _1 } => #{ _2 }" }.join(", ") } }" : "Hash"
      else class_name
      end
    end

    private

    def class_name = @desc[:ancestors][0]
    def elems = (@desc[:elems] || []).map { Value.new(_1) }
    def pairs = (@desc[:pairs] || []).map {|k, v| [Value.new(k), Value.new(v)] }

    # The tracer records only some of the elements of a large or deep value.
    def all_recorded?(key) = @desc[key]&.size == @desc[:size]

    def of_tuple?(ty)
      return false unless @desc[:ancestors].include?("Array")
      return true unless all_recorded?(:elems)
      elems.size == ty.types.size && ty.types.zip(elems).all? {|t, v| v.of_type?(t) }
    end

    def of_record?(ty)
      return false unless @desc[:ancestors].include?("Hash")
      return true unless all_recorded?(:pairs)
      fields = @desc[:pairs].to_h {|k, v| [k[:literal], Value.new(v)] }
      ty.fields.keys.all? { fields.key?(_1) } &&
        fields.all? {|k, v| ty.all_fields[k] && v.of_type?(ty.all_fields[k][0]) }
    end

    def of_class_instance?(ty)
      return false unless named?(ty.name, @desc[:ancestors])
      case plain_name(ty.name)
      when "Array" then elems.all? { _1.of_type?(ty.args[0]) }
      when "Hash" then pairs.all? {|k, v| k.of_type?(ty.args[0]) && v.of_type?(ty.args[1]) }
      else true
      end
    end

    # TypeProf may write `Foo::Bar` as `Bar`, so any `Bar` is accepted.
    def named?(type_name, names)
      name = plain_name(type_name)
      names.any? { _1 == name || _1.end_with?("::#{ name }") }
    end

    def plain_name(type_name) = type_name.to_s.delete_prefix("::")
  end

  # A call as RuntimeCheck::Tracer records it.
  class Call
    def initialize(record)
      @params = record[:params].map {|kind, name, desc| [kind, name, desc && Value.new(desc)] }
      @ret = Value.new(record[:ret])
    end

    # Yields a message for each value that no overload of `funcs` accepts.
    def each_mismatch(funcs)
      param_types = funcs.filter_map { param_types(_1) }
      @params.each_with_index do |(_, name, value), i|
        tys = param_types.map { _1[i] }
        next if value.nil? || tys.empty? || tys.any? { _1.nil? || value.of_type?(_1) }
        yield "#{ name }: #{ value } is not #{ union(tys) }"
      end
      rets = funcs.map(&:return_type)
      yield "return: #{ @ret } is not #{ union(rets) }" unless rets.any? { @ret.of_type?(_1) }
    end

    private

    # The type of each parameter, or nil if `func` has a different shape.
    def param_types(func)
      positionals =
        func.required_positionals.map { [:req, _1.type] } +
        func.optional_positionals.map { [:opt, _1.type] } +
        (func.rest_positionals ? [[:rest, array_of(func.rest_positionals.type)]] : []) +
        func.trailing_positionals.map { [:req, _1.type] }
      return nil unless @params.map(&:first).select { %i[req opt rest].include?(_1) } == positionals.map(&:first)
      keywords = func.required_keywords.merge(func.optional_keywords)
      @params.map do |kind, name, _|
        case kind
        when :req, :opt, :rest then positionals.shift[1]
        when :key, :keyreq then keywords[name]&.type
        when :keyrest then func.rest_keywords && hash_of(func.rest_keywords.type)
        end
      end
    end

    def array_of(ty)
      RBS::Types::ClassInstance.new(name: RBS::TypeName.parse("::Array"), args: [ty], location: nil)
    end

    def hash_of(ty)
      RBS::Types::ClassInstance.new(name: RBS::TypeName.parse("::Hash"), args: [RBS::Types::Bases::Any.new(location: nil), ty], location: nil)
    end

    def union(types) = types.map(&:to_s).uniq.join(" | ")
  end

  # The overloads that TypeProf infers for each method, such as "Foo#bar".
  class Signatures
    def initialize(rbs_list)
      @funcs = {}
      rbs_list.each do |rbs|
        _, _, decls = RBS::Parser.parse_signature(rbs)
        walk(decls, [])
      end
    end

    def [](key) = @funcs[key]

    private

    def walk(decls, nesting)
      decls.each do |decl|
        case decl
        when RBS::AST::Declarations::Class, RBS::AST::Declarations::Module
          walk(decl.members, nesting + [decl.name.to_s.delete_prefix("::")])
        when RBS::AST::Members::MethodDefinition
          key = "#{ nesting.join("::") }#{ decl.singleton? ? "." : "#" }#{ decl.name }"
          # A method defined twice has the types of both definitions.
          (@funcs[key] ||= []).concat(decl.overloads.map { _1.method_type.type })
        end
      end
    end
  end
end

service = TypeProf::Core::Service.new({})
ScenarioCheck.run("tool/runtime_check_known.txt") do |scenario|
  RuntimeCheck::Checker.new(scenario, service).run
end
