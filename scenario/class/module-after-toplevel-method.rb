## update
def foo = 1

module M
  def bar = 2
end

## assert
class Object
  def foo: -> Integer
end
module M
  def bar: -> Integer
end
