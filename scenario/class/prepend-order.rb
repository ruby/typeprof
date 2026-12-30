## update
module Caching
  def fetch = :cache
end

module Logging
  def fetch = :log
end

class Store
  prepend Caching, Logging
end

def test = Store.new.fetch

## assert
module Caching
  def fetch: -> :cache
end
module Logging
  def fetch: -> :log
end
class Store
  prepend Logging
  prepend Caching
end
class Object
  def test: -> :cache
end
