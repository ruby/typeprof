# Runs the Ruby files of a scenario, and writes to OUTPUT a Marshal dump of
# what happened:
#
#   calls:     { "Foo#bar" => Set[{ params: [[kind, name, value]], ret: value }] }
#   returned:  Set[[path, lineno, name]] where a method was called that returned
#   raised:    Set[[path, lineno]] where an exception was raised, or where a
#              method was called that an exception left
#   truncated: whether the program was stopped after MAX_EVENTS
#
# A value is written as a Hash made by `describe`, so that it can be checked
# against a type without the object itself.
#
# TracePoint does not tell these cases apart, so the record may be wrong:
#
# - A method left by `throw`, or by `break` or `return` in a block, looks as if
#   it returned nil.
# - When C code such as `Array#join` rescues an exception, the methods running
#   then look as if the exception left them.
#
# Usage: ruby tracer.rb OUTPUT FILE...

module RuntimeCheck
  class Tracer
    MAX_ELEMS = 8
    MAX_DEPTH = 3
    # Limits events, not seconds, to give the same result on any machine.
    MAX_EVENTS = 100_000

    # `key` is nil if the method is not recorded.
    Frame = Struct.new(:depth, :key, :params, :unrescued)

    def initialize(output, files)
      @output = output
      @paths = files.to_h {|f| [File.expand_path(f), f] }
      @calls = {}
      @returned = Set[]
      @raised = Set[]
      @events = 0
      # Each fiber, and so each thread, has its own stack.
      @stacks = {}.compare_by_identity
    end

    def run
      @tp = TracePoint.new(:line, :b_call, :call, :return, :c_return, :raise, :rescue) do |t|
        case t.event
        when :line, :b_call then count_event(t)
        when :call then on_call(t)
        when :return then on_return(t)
        when :c_return then on_c_return(t)
        when :raise then on_raise(t)
        when :rescue then on_rescue
        end
      # Stop here, or the program may rescue an error of the tracer and hide it.
      rescue StandardError => e
        $stderr.puts e.full_message
        exit!(1)
      end

      # Without this, some calls, such as `new` and `Integer#+`, give no event.
      RubyVM::InstructionSequence.compile_option = { specialized_instruction: false }
      srand(0)
      @tp.enable
      @paths.each_key do |path|
        # A SystemStackError in the TracePoint block may have left the stacks wrong.
        @stacks.clear
        load path
      # Run the other files even if one fails, so that they are checked too.
      rescue Exception
      end
      @tp.disable
      dump(truncated: false)
    end

    private

    # The first frame is for the code outside methods.
    def stack = @stacks[Fiber.current] ||= [Frame.new(unrescued: 0)]

    def count_event(t)
      return unless @paths[t.path]
      @events += 1
      truncate if @events == MAX_EVENTS
    end

    def on_call(t)
      depth = caller_locations.size
      # A `retry` repeats the call event of a frame. Core methods may share a depth.
      return if stack.last.depth == depth && !t.path.start_with?("<internal:")
      key = @paths[t.path] && method_key(t)
      params = key && t.parameters.map {|kind, name| [kind, name, describe_param(t.binding, name)] }
      stack << Frame.new(depth, key, params, 0)
    end

    def on_return(t)
      # A `return` outside methods also gives an event.
      return unless t.method_id
      unwound = unwound?
      frame = stack.pop
      # A method that an exception leaves gives nil as its return value.
      if frame.key && !unwound
        (@calls[frame.key] ||= Set[]) << { params: frame.params, ret: describe(t.return_value) }
      end
      # Skip this method, the TracePoint block, and the returning method.
      loc = caller_locations(3, 1).first
      record_call_site(loc.absolute_path, loc.lineno, t.callee_id, unwound) if loc
    end

    def on_c_return(t)
      record_call_site(t.path, t.lineno, t.callee_id, unwound?)
    end

    def record_call_site(path, lineno, name, unwound)
      path = @paths[path] or return
      if unwound
        @raised << [path, lineno]
      else
        @returned << [path, lineno, name]
      end
    end

    def on_raise(t)
      stack.each { _1.unrescued += 1 }
      path = @paths[t.path]
      @raised << [path, t.lineno] if path
    end

    def on_rescue
      stack.each { _1.unrescued -= 1 }
    end

    def unwound? = stack.last.unrescued > 0

    def truncate
      @tp.disable
      dump(truncated: true)
      # `ensure` in the program must not run.
      exit!
    end

    def dump(truncated:)
      data = { calls: @calls, returned: @returned, raised: @raised, truncated: }
      File.binwrite(@output, Marshal.dump(data))
    end

    def describe(val, depth = 0)
      desc = { ancestors: ancestor_names(val) }
      case val
      when nil, true, false, Symbol, Integer, String
        # A plain copy, as the program may change it or use a subclass of String.
        desc[:literal] = val.is_a?(String) ? String.new(val) : val
      when Module
        desc[:module] = val.ancestors.filter_map(&:name)
      when Array
        desc[:size] = val.size
        desc[:elems] = val.first(MAX_ELEMS).map {|v| describe(v, depth + 1) } if depth < MAX_DEPTH
      when Hash
        desc[:size] = val.size
        desc[:pairs] = val.first(MAX_ELEMS).map {|k, v| [describe(k, depth + 1), describe(v, depth + 1)] } if depth < MAX_DEPTH
      end
      desc
    end

    # Includes the modules that extend the object. A BasicObject has no `class`.
    def ancestor_names(val)
      Kernel.instance_method(:singleton_class).bind_call(val).ancestors.filter_map(&:name)
    rescue TypeError # An Integer or a Symbol, for example, has no singleton class.
      val.class.ancestors.filter_map(&:name)
    end

    # Anonymous parameters, such as `*`, and destructuring ones cannot be read.
    def describe_param(binding, name)
      describe(binding.local_variable_get(name)) if name && !%i[* ** &].include?(name)
    end

    def method_key(tp)
      owner = tp.defined_class
      if owner.singleton_class?
        name = owner.attached_object.name if Module === owner.attached_object
        name && "#{ name }.#{ tp.method_id }"
      else
        owner.name && "#{ owner.name }##{ tp.method_id }"
      end
    end
  end
end

RuntimeCheck::Tracer.new(ARGV[0], ARGV[1..]).run
