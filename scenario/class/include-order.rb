## update
module Caching
  def fetch = :cache
end

module Logging
  def fetch = :log
end

class Store
  include Caching, Logging
end

## assert
module Caching
  def fetch: -> :cache
end
module Logging
  def fetch: -> :log
end
class Store
  include Logging
  include Caching
end
