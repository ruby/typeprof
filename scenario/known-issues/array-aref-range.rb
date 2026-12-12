## update
def foo
  [1, 2, 3][1..]
end

def bar(a)
  a[0..1]
end

bar([1, "str"])

## expected
class Object
  def foo: -> Array[Integer]?
  def bar: ([Integer, String]) -> Array[Integer | String]?
end

## assert
class Object
  def foo: -> Integer
  def bar: ([Integer, String]) -> (Integer | String)
end
