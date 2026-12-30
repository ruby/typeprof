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

## update
module UI
  def say(message) = puts(message)
end

module DSL
  include UI

  def show_help = say("Usage: app COMMAND")
end

class Object
  include DSL
end

## assert
module UI : BasicObject
  def say: (String) -> nil
end
module DSL : BasicObject
  include UI
  def show_help: -> nil
end
class Object < BasicObject
  include DSL
end
