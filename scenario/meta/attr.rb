## update
class Foo
  attr :name

  def initialize
    @name = "foo"
  end
end

Foo.new.name

## assert
class Foo
  def name: -> String
  def initialize: -> void
end

## update
class Foo
  attr :x, :y

  def initialize
    @x = 1
    @y = "str"
  end
end

## assert
class Foo
  def x: -> Integer
  def y: -> String
  def initialize: -> void
end

## update
class Foo
  attr
end

## assert
class Foo
end

## update
class Foo
  class << self
    attr :name
  end

  @name = "foo"
end

## assert
class Foo
  def self.name: -> String
end
