## update
module Tryable
  def try(name) = public_send(name)
end

class Object
  include Tryable
end

module Kernel
  def silence = nil
end

## assert
module Tryable : BasicObject
  def try: (untyped) -> untyped
end
class Object < BasicObject
  include Tryable
end
module Kernel
  def silence: -> nil
end
