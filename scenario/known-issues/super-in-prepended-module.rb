## update
module Loud
  def greet(name) = super.upcase
end

class Greeter
  prepend Loud

  def greet(name) = "Hello, #{name}"
end

Greeter.new.greet("Bob")

## expected
module Loud
  def greet: (String) -> String
end
class Greeter
  prepend Loud
  def greet: (String) -> String
end

## assert
module Loud
  def greet: (String) -> untyped
end
class Greeter
  prepend Loud
  def greet: (untyped) -> String
end
