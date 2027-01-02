## update
module Store
  def fetch = :store
end

module Caching
  include Store
end

module Logging
  def fetch = :log
end

class Client
  extend Caching
  extend Logging

  def self.load = fetch
end

## assert
module Store
  def fetch: -> :store
end
module Caching
  include Store
end
module Logging
  def fetch: -> :log
end
class Client
  extend Caching
  extend Logging
  def self.load: -> :log
end
