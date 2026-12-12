## update
Foo = Data.define(:x, :y)
Foo.new(x: 1, y: "a")

## expected
class Foo < Data
  def initialize: (x: Integer, y: String) -> void
  def x: -> Integer
  def y: -> String
end

## assert
class Foo
  def x: -> Integer
  def y: -> String
  def initialize: (x: Integer, y: String) -> void
end

## update
class Bar < Data.define(:name)
  def greet = "hi, #{name}"
end

Bar.new(name: "taro").greet

## expected
class Bar < Data
  def initialize: (name: String) -> void
  def name: -> String
  def greet: -> String
end

## assert
class Bar
  def greet: -> String
end
