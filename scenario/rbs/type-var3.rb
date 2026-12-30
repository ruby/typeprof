## update: test.rbs
class Foo
  def foo: [X] (X) -> Integer
end

## update: test.rb
class Foo
  def foo(x)
    x
  end
end

## diagnostics: test.rb
(3,4)-(3,5): expected: Integer; actual: var[X]

## update: test.rbs
class Foo
  def foo: [X] (X) -> X
end

## diagnostics: test.rb
