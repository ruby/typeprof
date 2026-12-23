## update: test.rbs
class Parent
  def initialize: (name: String, age: Integer) ?{ () -> void } -> void
  def foo: (a: Integer, b: Integer) ?{ () -> void } -> :b
         | (a: Integer, c: Integer) ?{ () -> void } -> :c
  def bar: (a: Integer, ?b: String) ?{ () -> void } -> :ok
end

## update: test.rb
# The methods are never called, so the rest keywords are unknown
class Child < Parent
  def initialize(name:, **rest)
    super
  end

  def foo(a:, **rest)
    super
  end

  # The type of `a:` must not be used for the unknown `b:`
  def bar(a: 1, **rest)
    super
  end
end

## assert: test.rb
class Child < Parent
  def initialize: (name: untyped, **untyped) -> void
  def foo: (a: untyped, **untyped) -> (:b | :c)
  def bar: (?a: Integer, **untyped) -> :ok
end

## diagnostics
