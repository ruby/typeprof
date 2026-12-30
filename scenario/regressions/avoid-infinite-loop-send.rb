## update
def foo(x)
  x.__send__(:each) {|y| foo(y) }
end
foo([1])

## assert
class Object
  def foo: (Integer | [Integer]) -> Array[Integer]
end

## update
def foo(x)
  x.__send__(*[:each]) {|y| foo(y) }
end
foo([1])

## assert
class Object
  def foo: (Integer | [Integer]) -> Array[Integer]
end

## update
def foo(x)
  args = []
  args << :each
  x.__send__(*args) {|y| foo(y) }
end
foo([1])

## assert
class Object
  def foo: (Integer | [Integer]) -> Array[Integer]
end
