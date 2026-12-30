## update: test0.rb
module Caching
  def fetch = :cache
end

def test = Store.new.fetch

## update: test1.rb
class Store
  prepend Caching

  def fetch = :store
end

## assert: test0.rb
module Caching
  def fetch: -> :cache
end
class Object
  def test: -> :cache
end

## update: test1.rb
class Store
  def fetch = :store
end

## assert: test0.rb
module Caching
  def fetch: -> :cache
end
class Object
  def test: -> :store
end
