## update
module M
  def foo = "foo"
  def bar = "bar"
  module_function :foo
end

C.foo

## expected
module M
  def self.foo: -> String
  def bar: -> String
  private
  def foo: -> String
end

## assert
module M
  def foo: -> String
  def self.foo: -> String
  def bar: -> String
end

## update
module M
  def foo = "foo"
  def bar = "bar"
  module_function :foo, :bar
end

C.foo
C.bar

## expected
module M
  def self.foo: -> String
  def self.bar: -> String
  private
  def foo: -> String
  def bar: -> String
end

## assert
module M
  def foo: -> String
  def self.foo: -> String
  def bar: -> String
  def self.bar: -> String
end

## update
module M
  module_function

  def foo = "foo"
  def bar = "bar"
end

C.foo
C.bar

## expected
module M
  def self.foo: -> String
  def self.bar: -> String
  private
  def foo: -> String
  def bar: -> String
end

## assert
module M
  def foo: -> String
  def self.foo: -> String
  def bar: -> String
  def self.bar: -> String
end
