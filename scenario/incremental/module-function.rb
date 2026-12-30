## update
module Foo
  def bar = 42
end

def main = Foo.bar

## assert
module Foo
  def bar: -> Integer
end
class Object
  def main: -> untyped
end

## update
module Foo
  module_function

  def bar = 42
end

def main = Foo.bar

## assert
module Foo
  def bar: -> Integer
  def self.bar: -> Integer
end
class Object
  def main: -> Integer
end

## update
module Foo
  def bar = 42
end

def main = Foo.bar

## assert
module Foo
  def bar: -> Integer
end
class Object
  def main: -> untyped
end
