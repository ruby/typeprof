## update
def foo = 1

X = 1

def bar = X

## assert
class Object
  def foo: -> Integer
end
X: Integer
class Object
  def bar: -> Integer
end
