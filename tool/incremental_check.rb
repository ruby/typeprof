# Checks that incremental updates give the same result as a fresh analysis.
#
# After each `## update` of a scenario, each line of the Ruby files is deleted
# or rewritten (see MUTATIONS) and then restored. After the edit, the result
# must equal a fresh analysis of the edited files. After the restore, it must
# equal the result before the edit. This is done again with the top-level
# statements copied into a method, because an edit always re-analyzes the
# top-level code but reuses unchanged method bodies.
#
# The violations that exist now are listed in incremental_check_known.txt. The
# check fails if a violation is not in the list, or if a listed one does not
# occur any more. Run with --update-known to rewrite the list.
#
# Usage:
#   bundle exec ruby tool/incremental_check.rb [--update-known]

require "etc"
require_relative "../lib/typeprof"

update_known = ARGV.delete("--update-known")
abort "Usage: bundle exec ruby tool/incremental_check.rb [--update-known]" unless ARGV.empty?
Dir.chdir(File.expand_path("..", __dir__))
KNOWN_FILE = "tool/incremental_check_known.txt"

class Checker
  # Pairs of constructs that the analysis must handle alike.
  MUTATIONS = [
    ["Struct.new -> Data.define", /\bStruct\.new\b/, "Data.define"],
    ["Data.define -> Struct.new", /\bData\.define\b/, "Struct.new"],
    ["include -> extend", /\binclude\b/, "extend"],
    ["extend -> include", /\bextend\b/, "include"],
    ["prepend -> include", /\bprepend\b/, "include"],
    ["attr_reader -> attr_accessor", /\battr_reader\b/, "attr_accessor"],
    ["attr_accessor -> attr_reader", /\battr_accessor\b/, "attr_reader"],
    ["attr_writer -> attr_accessor", /\battr_writer\b/, "attr_accessor"],
    ["if -> unless", /\bif\b/, "unless"],
    ["unless -> if", /\bunless\b/, "if"],
    ["super -> super()", /\bsuper\b(?![(])/, "super()"],
    ["super() -> super", /\bsuper\(\)/, "super"],
    ["def self.x -> def x", /\bdef self\./, "def "],
    ["integer -> string", /(?<![\w.:@$])\d+(?![\w.])/, "\"str\""],
    ["string -> symbol", /"[^"#\\]*"/, ":sym"],
  ]

  # Not copied into a method: a definition need not be analyzed twice, and a
  # constant cannot be assigned in a method.
  DEFINITION_NODES = [
    Prism::DefNode, Prism::ClassNode, Prism::ModuleNode, Prism::SingletonClassNode,
    Prism::ConstantWriteNode, Prism::ConstantPathWriteNode, Prism::ConstantOrWriteNode,
    Prism::ConstantOperatorWriteNode, Prism::MultiWriteNode,
  ]

  attr_reader :violations

  def initialize(scenario, incremental, fresh)
    @scenario = scenario
    @incremental = incremental
    @fresh = fresh
    @violations = []
  end

  def run
    files = {}
    parse_updates.each_with_index do |(path, code), idx|
      # A file that does not parse keeps its previous result, as in an editor.
      next unless @incremental.update_file(path, code)
      files[path] = code
      step = "update ##{ idx + 1 }"
      rebuild(files) unless verify(step, fresh_result(files), files)
      mutate(step, files)
      mutate_in_method(step, files)
    end
  # A crash is listed like a mismatch. SystemStackError is not a StandardError.
  rescue StandardError, SystemStackError => e
    violation("error", "#{ e.class }: #{ e.message }\n#{ e.backtrace.first(3).join("\n") }\n")
  end

  private

  # As in test/scenario_compiler.rb, a path given to any directive is the file
  # of the following updates. Marker lines are kept: they are comments.
  def parse_updates
    updates = []
    file = "test.rb"
    code = nil
    File.foreach(@scenario, encoding: "UTF-8") do |line|
      if line =~ /\A##\s*(\w+)(?::\s*([^\s:\[]+))?/
        file = $2 if $2
        code = $1 == "update" ? +"" : nil
        updates << [file, code] if code
      elsif code
        code << line
      end
    end
    updates
  end

  # Only the lines of `orig_files` are mutated, not the copies in the method.
  def mutate(step, files, orig_files = files)
    files.each_key.select {|path| path.end_with?(".rb") }.each do |path|
      lines = files[path].lines
      orig_files[path].lines.each_index do |i|
        mutants(lines[i]).each do |desc, new_line|
          mutant = files.merge(path => (lines[0...i] + [new_line] + lines[i + 1..]).join)
          key = "#{ step }, #{ desc } at #{ path }:#{ i + 1 }"
          before = snapshot(@incremental, files)
          next unless @incremental.update_file(path, mutant[path])
          if verify(key, fresh_result(mutant), mutant)
            @incremental.update_file(path, files[path])
            next if verify("#{ key }, restored", before, files)
          end
          rebuild(files)
        end
      end
    end
  end

  def mutate_in_method(step, files)
    wrapped = files.to_h {|path, code| [path, path.end_with?(".rb") ? copy_toplevel_into_method(code) : code] }
    return if wrapped == files
    # Some code cannot be in a method, such as `BEGIN` or a class in a block.
    return if wrapped.any? {|_, code| Prism.parse(code).failure? }
    changed = wrapped.keys.select {|path| wrapped[path] != files[path] }
    changed.each {|path| @incremental.update_file(path, wrapped[path]) }
    mutate("#{ step } with the top-level copied into a method", wrapped, files)
    changed.each {|path| @incremental.update_file(path, files[path]) }
  end

  def mutants(line)
    out = []
    out << ["delete line", ""] unless line.strip.empty?
    MUTATIONS.each do |name, re, replacement|
      out << [name, line.sub(re, replacement).chomp + "\n"] if line.match?(re)
    end
    out
  end

  def copy_toplevel_into_method(code)
    stmts = Prism.parse(code).value.statements.body.reject {|n| DEFINITION_NODES.any? {|k| n.is_a?(k) } }
    return code if stmts.empty?
    code + "\ndef __incremental_check\n" + stmts.map {|n| n.slice + "\n" }.join + "end\n"
  end

  # Files are analyzed in the order of their first `## update`, as the
  # scenario test does.
  def fresh_result(files)
    @fresh.reset!
    files.each {|path, code| @fresh.update_file(path, code) }
    snapshot(@fresh, files)
  end

  # What a user sees.
  def snapshot(service, files)
    files.keys.select {|path| path.end_with?(".rb") }.sort.map do |path|
      diags = []
      service.diagnostics(path) {|d| diags << "#{ d.code_range }: #{ d.msg }" }
      "## #{ path }\n#{ service.dump_declarations(path) }\n## diagnostics\n#{ diags.sort.join("\n") }\n"
    end.join
  end

  # Records a violation unless the incremental result is `expected`.
  def verify(key, expected, files)
    actual = snapshot(@incremental, files)
    return true if actual == expected
    diff = (expected.lines - actual.lines).map {|l| "- #{ l }" } + (actual.lines - expected.lines).map {|l| "+ #{ l }" }
    violation(key, "the incremental result differs (- expected, + actual)\n#{ diff.first(20).join }")
    false
  end

  # After a mismatch, start again from a fresh analysis so that the stale
  # result does not cause the next mismatches.
  def rebuild(files)
    @incremental = TypeProf::Core::Service.new({})
    files.each {|path, code| @incremental.update_file(path, code) }
  end

  def violation(key, message)
    @violations << { key: "#{ @scenario }: #{ key }", message: "#{ @scenario }: #{ key }: #{ message }" }
  end
end

# Each scenario runs in a process forked from this one, which holds two services
# that have analyzed nothing. So a scenario does not depend on the others, and
# no service is created for each scenario.
def check_all(scenarios)
  incremental = TypeProf::Core::Service.new({})
  fresh = TypeProf::Core::Service.new({})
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
    pid = fork do
      checker = Checker.new(scenario, incremental, fresh)
      checker.run
      Marshal.dump(checker.violations, writer)
    end
    writer.close
    running << [scenario, pid, reader]
  end
  collect.call until running.empty?
  violations.sort_by {|v| v[:key] }
end

scenarios = Dir.glob("scenario/**/*.rb")

violations = check_all(scenarios)
keys = violations.map {|v| v[:key] }

if update_known
  File.write(KNOWN_FILE, keys.map {|k| k + "\n" }.join)
  puts "Wrote #{ keys.size } violations to #{ KNOWN_FILE }"
  exit
end

known = File.readlines(KNOWN_FILE, chomp: true)
new_violations = violations.reject {|v| known.include?(v[:key]) }
fixed = known - keys

new_violations.each {|v| puts v[:message], "" }
unless fixed.empty?
  puts "These violations in #{ KNOWN_FILE } do not occur any more:", fixed.map {|k| "  #{ k }" }, ""
end
puts "#{ scenarios.size } scenarios: #{ new_violations.size } new violations, #{ fixed.size } fixed, #{ known.size - fixed.size } known"
if !new_violations.empty? || !fixed.empty?
  puts "If this is expected, run `bundle exec ruby tool/incremental_check.rb --update-known`."
  exit 1
end
