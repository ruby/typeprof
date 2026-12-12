## update
k = Time
class << k
  def foo = :ok
end

## expected
class Time
  def self.foo: -> :ok
end

## assert

## update
class Foo
  class << self
    def self.bar = :ok
  end
end

## expected
class Foo
end

## assert
class Foo
  def self.bar: -> :ok
end
