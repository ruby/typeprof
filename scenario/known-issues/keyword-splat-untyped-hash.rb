## update: test.rbs
class Parent
  def initialize: (name: String, age: Integer) ?{ () -> void } -> void
end

## update: test.rb
class Child < Parent
  def initialize(name:, **rest)
    super
  end
end

# The splatted hash is unknown, so it may supply `age:`. However, the type of
# `name:` leaks into the values of the splatted hash.
def check1(h) = Child.new(name: "str", **h)
def check2(h) = Parent.new(name: "str", **h)

## expected
class Child < Parent
  def initialize: (name: String, **untyped) -> void
end
class Object
  def check1: (untyped) -> Child
  def check2: (untyped) -> Parent
end

## assert: test.rb
class Child < Parent
  def initialize: (name: String, **String) -> void
end
class Object
  def check1: (untyped) -> Child
  def check2: (untyped) -> Parent
end

## expected


## diagnostics: test.rb
(3,4)-(3,9): wrong type of arguments
(10,23)-(10,26): wrong type of arguments
