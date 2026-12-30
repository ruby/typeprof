## update
class Headers < Hash
  def content_type = self["content-type"]
end

class CookieJar
  include Enumerable

  def each(&block) = ["id=1", "lang=ja"].each(&block)
end

class Format
  extend Enumerable

  def self.each(&block) = ["json", "yaml"].each(&block)
end

## assert
class Headers < Hash[untyped, untyped]
  def content_type: -> untyped
end
class CookieJar
  include Enumerable[untyped]
  def each: { (String) -> untyped } -> Array[String]
end
class Format
  extend Enumerable[untyped]
  def self.each: { (String) -> untyped } -> Array[String]
end

## update: test.rbs
class Profiles < Hash[Symbol, Array[String]]
end

## update: test.rb
class Profiles < Hash
  def names = keys
end

## assert: test.rb
class Profiles < Hash[Symbol, Array[String]]
  def names: -> Array[Symbol]
end
