## update
class Foo
  X = 1

  def self.foo = self::X
end

## expected
class Foo
  X: Integer
  def self.foo: -> Integer
end

## assert
class Foo
  X: Integer
  def self.foo: -> untyped
end

## update
class Foo
  X = 1

  def foo = self.class::X
end

Foo.new.foo

## expected
class Foo
  X: Integer
  def foo: -> Integer
end

## assert
class Foo
  X: Integer
  def foo: -> untyped
end
