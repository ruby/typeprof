require_relative "helper"
require_relative "scenario_compiler"

slow = ENV["SLOW"]
base_dir = File.join(File.dirname(__dir__))
scenarios = Dir.glob(File.join(base_dir, "scenario/**/*.rb"))
scenarios = scenarios.reject {|path| path.start_with?(File.join(base_dir, "scenario/known-issues")) }
# Prism 2.0 or later parses with the syntax of the running Ruby.
scenarios -= [File.join(base_dir, "scenario/block/it.rb")] if RUBY_VERSION < "3.4"
scenarios = scenarios.map {|scenario| scenario.delete_prefix(base_dir + File::Separator) }
ScenarioCompiler.new(scenarios, fast: !slow).run
