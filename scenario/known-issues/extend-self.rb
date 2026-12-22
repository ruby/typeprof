## update
module M
  extend self

  def hello = "hi"
end

M.hello

## expected
module M
  def hello: -> String
  def self.hello: -> String
end

## assert
module M
  def hello: -> String
end

## update
module Helpers
  def shout(s) = s.upcase
end

module App
  extend Helpers
end

App.shout("hi")

## expected
module Helpers
  def shout: (String) -> String
end
module App
  extend Helpers
end

## assert
module Helpers
  def shout: (String) -> String
end
module App
end
