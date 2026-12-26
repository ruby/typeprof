## update
class Foo
end

class Bar
  #: -> Foo[Integer]
  def foo = Foo.new

  #: -> Comparable[Integer]
  def included_module = 1

  #: -> Array[Integer, String]
  def array = [1]
end

## assert
class Foo
end
class Bar
  def foo: -> Foo
  def included_module: -> Comparable
  def array: -> Array[Integer]
end

## diagnostics
(6,12)-(6,19): expected: Foo[...]; actual: Foo
(9,24)-(9,25): expected: Comparable[...]; actual: Integer
(12,14)-(12,17): expected: Array[...]; actual: [Integer]
