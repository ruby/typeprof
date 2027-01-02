## update: client.rb
class Client
  include Caching
  include Logging
end

## update: logging.rb
# `Logging` is resolved before `Caching`, unlike the order of `include`
module Logging
  def fetch = :log
end

## update: caching.rb
module Caching
  def fetch = :cache
end

## assert: client.rb
class Client
  include Caching
  include Logging
end
