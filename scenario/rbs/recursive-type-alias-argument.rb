## update: test.rbs
class Object
  type context = [context, String] | nil
  def resolve: (context) -> String
end

## update: test.rb
def resolve_from_root
  resolve(nil)
end

## diagnostics: test.rb

## update: test.rb
def resolve_in(names)
  context = nil
  names.each { |name| context = [context, name] }
  resolve(context)
end

resolve_in(["Foo", "Bar"])

## diagnostics: test.rb

## update: test.rbs
class Object
  type expr = Integer | [expr, Symbol, expr]
  def evaluate: (expr) -> Integer
end

## update: test.rb
def sum(first, rest)
  expr = first
  rest.each { |n| expr = [expr, :+, n] }
  evaluate(expr)
end

sum("1", ["2", "3"])

## diagnostics: test.rb
(4,2)-(4,10): wrong type of arguments

## update: test.rb
def sum_literals
  evaluate([["1", :+, 2], :+, 3])
end

## diagnostics: test.rb
(2,2)-(2,10): wrong type of arguments
