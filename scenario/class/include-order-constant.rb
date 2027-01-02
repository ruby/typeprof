## update
module Caching
  LEVEL = :cache
end

module Logging
  LEVEL = :log
end

class Client
  include Caching
  include Logging

  def level = LEVEL
end

## assert
module Caching
  LEVEL: :cache
end
module Logging
  LEVEL: :log
end
class Client
  include Caching
  include Logging
  def level: -> :log
end
