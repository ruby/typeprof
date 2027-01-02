## update
module Caching
  def fetch = :cache
end

module Logging
  def fetch = :log
end

class Store
  extend Caching, Logging
end

## assert
module Caching
  def fetch: -> :cache
end
module Logging
  def fetch: -> :log
end
class Store
  extend Logging
  extend Caching
end
