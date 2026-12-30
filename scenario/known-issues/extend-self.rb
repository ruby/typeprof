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
