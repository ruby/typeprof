## update
class Client
  attr_accessor :timeout

  def timeout = @timeout || 10
end

Client.new.timeout = 30

## assert
class Client
  def timeout: -> Integer
  def timeout=: (Integer) -> Integer
end
