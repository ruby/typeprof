## update: test.rbs
class Parent
  def foo: (a: Integer, b: Integer) -> :b
         | (a: Integer, c: Integer) -> :c
end

## update: test.rb
class Child < Parent
  def foo(a:, **rest)
    super
  end
end
Child.new.foo(a: 1, **{b: 2})

## assert: test.rb
class Child < Parent
  def foo: (a: Integer, **Integer) -> (:b | :c)
end

## diagnostics
