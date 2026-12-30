## update: client.rb
class Client
  prepend Caching
  prepend Logging
end

def test = Client.new.fetch

## update: logging.rb
# `Logging` is resolved before `Caching`, unlike the order of `prepend`
module Logging
  def fetch = :log
end

## update: caching.rb
module Caching
  def fetch = :cache
end

## assert: client.rb
class Client
  prepend Caching
  prepend Logging
end
class Object
  def test: -> :log
end
