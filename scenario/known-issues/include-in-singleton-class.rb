## update
module Helpers
  def helper = :ok
end

class Foo
  class << self
    include Helpers

    def bar = helper
  end
end

## expected
module Helpers
  def helper: -> :ok
end
class Foo
  extend Helpers
  def self.bar: -> :ok
end

## assert
module Helpers
  def helper: -> :ok
end
class Foo
  include Helpers
  def self.bar: -> untyped
end
