# Parts for a check that finds violations, { key:, message: }, in each scenario.

require "etc"
require_relative "../lib/typeprof"

module ScenarioCheck
  # Checks each scenario with the block, which returns the violations.
  def self.run(known_path, &check)
    update_known = ARGV.delete("--update-known")
    abort "Usage: bundle exec ruby #{ $0 } [--update-known]" unless ARGV.empty?
    Dir.chdir(File.expand_path("..", __dir__))

    scenarios = Dir.glob("scenario/**/*.rb")
    violations = each_in_fork(scenarios, &check)
    known = KnownList.new(known_path)
    update_known ? known.update(violations) : known.report(violations, scenarios.size)
  end

  # The `## update`s as [[path, code]], parsed in the same way as ScenarioCompiler.
  def self.parse_updates(scenario)
    updates = []
    file = "test.rb"
    # As in the compiler, a marker belongs to the file last given by a path.
    marker_file = file
    marker_files = {}
    code = nil
    marker_continuation = false
    File.foreach(scenario, encoding: "UTF-8") do |line|
      if marker_continuation || line.match?(/\A#[\s\^]*(?:\^+\[\w+\][\s\^]*)+\z/)
        marker_continuation = false
        line.scan(/\^+\[(\w+)\]/) { marker_files[$1] = marker_file }
      elsif line =~ /\A##\s*(\w+)(?::\s*(?:\[(\w+)\]|([^\s:]+)))?/
        file = $2 ? marker_files.fetch($2) : $3 || file
        marker_file = $3 if $3
        code = $1 == "update" ? +"" : nil
        updates << [file, code] if code
      elsif line.match?(/\A#\\\s*\z/)
        marker_continuation = true
      elsif code
        code << line
      end
    end
    updates
  end

  # Runs each scenario in its own process, so that they do not affect each other.
  def self.each_in_fork(scenarios)
    running = []
    violations = []
    collect = -> do
      scenario, pid, reader = running.shift
      data = reader.read
      Process.wait(pid)
      raise "#{ scenario }: the check process failed" unless $?.success?
      violations.concat(Marshal.load(data))
    end
    scenarios.each do |scenario|
      collect.call if running.size >= Etc.nprocessors
      reader, writer = IO.pipe
      pid = fork { Marshal.dump(yield(scenario), writer) }
      writer.close
      running << [scenario, pid, reader]
    end
    collect.call until running.empty?
    violations.sort_by { _1[:key] }
  end

  # Known violations do not fail the check, but a fixed one must leave the list.
  class KnownList
    def initialize(path)
      @path = path
    end

    def update(violations)
      File.write(@path, violations.map {|v| v[:key] + "\n" }.join)
      puts "Wrote #{ violations.size } violations to #{ @path }"
    end

    def report(violations, scenario_count)
      known = File.readlines(@path, chomp: true)
      new_violations = violations.reject {|v| known.include?(v[:key]) }
      fixed = known - violations.map {|v| v[:key] }

      new_violations.each {|v| puts v[:message], "" }
      unless fixed.empty?
        puts "These violations in #{ @path } do not occur any more:", fixed.map {|k| "  #{ k }" }, ""
      end
      puts "#{ scenario_count } scenarios: #{ new_violations.size } new violations, #{ fixed.size } fixed, #{ known.size - fixed.size } known"
      if !new_violations.empty? || !fixed.empty?
        puts "If this is expected, run `bundle exec ruby #{ $0 } --update-known`."
        exit 1
      end
    end
  end
end
