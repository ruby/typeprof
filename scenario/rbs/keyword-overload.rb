## update: test.rbs
class C
  def foo: (key: Integer, ?limit: Integer) -> Integer
         | (key: Integer, exception: bool) -> Symbol
         | (key: String) -> String
end

## update: test.rb
class C
  def bar
    foo(key: 1)
  end
  def baz
    foo(key: "s")
  end
end

## assert: test.rb
class C
  def bar: -> Integer
  def baz: -> String
end
