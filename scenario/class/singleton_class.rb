## update
class << Time
  def foo = :ok
end

## assert
class Time
  def self.foo: -> :ok
end

## update
module M; end

class << M
  def foo = :ok
end

## assert
module M
end
module M
  def self.foo: -> :ok
end

## update
class << Comparable
  def foo = :ok
end

## assert
module Comparable
  def self.foo: -> :ok
end

## update
class Foo < Unknown; end

class << Foo
  def foo = :ok
end

## assert
class Foo # failed to identify its superclass
end
class Foo # failed to identify its superclass
  def self.foo: -> :ok
end

## update
class Foo
  class << self
    def foo = :ok
  end
end

## assert
class Foo
  def self.foo: -> :ok
end

## update
class Bar; end

class Foo < Bar
  class << self
    def foo = :ok
  end
end

## assert
class Bar
end
class Foo < Bar
  def self.foo: -> :ok
end

## update
class Foo
  def self.foo
    (class << self; self; end)
  end
end

## assert
class Foo
  def self.foo: -> untyped
end
