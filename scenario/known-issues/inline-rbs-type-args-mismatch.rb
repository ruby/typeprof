## update
class Foo
end

class Bar
  #: -> Foo[Integer]
  def foo = Foo.new
end

## raises
NoMethodError

## expected
class Foo
end
class Bar
  def foo: -> Foo[Integer]
end

## assert
class Foo
end
class Bar
  def foo: -> Foo
end
