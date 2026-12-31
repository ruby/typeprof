## update: test/title_test.rb
# Each test file defines its own `Album`
Album = Struct.new(:title)
Album.new("Blue")

## update: test/year_test.rb
Album = Struct.new(:title, :year)
Album.new("Blue", 1971)

## assert: test/title_test.rb
class Album
  def title: -> String
  def title=: (untyped) -> untyped
  def initialize: (?String) -> void | (?String, ?Integer) -> void
  def self.[]: (?String) -> Album | (?String, ?Integer) -> Album
end

## assert: test/year_test.rb
class Album
  def year: -> Integer
  def year=: (untyped) -> untyped
end

## update: point.rb
if RUBY_VERSION >= "3.2"
  Point = Data.define(:x)
else
  Point = Struct.new(:x)
end

Point.new(1)

## assert: point.rb
class Point
  def x: -> Integer
  def initialize: (x: untyped) -> void | (?Integer) -> void
end
class Point
  def x=: (untyped) -> untyped
  def self.[]: (?Integer) -> Point
end
