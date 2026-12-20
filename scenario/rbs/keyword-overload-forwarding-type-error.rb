## update: test.rbs
class Object
  def foo: (a: Integer) -> Integer
  def bar: (key: Integer) -> Integer
         | (key: String) -> String
  def baz: (key: Integer) -> Integer
         | (*untyped, key: String) -> String
end

## update: test.rb
def wrapper1(...)
  foo(...)
end
wrapper1(a: 1)
wrapper1(a: "s")

def wrapper2(...)
  bar(...)
end
wrapper2(key: 1)
wrapper2(key: :sym)

def wrapper3(...)
  baz(...)
end
wrapper3(key: 1)
wrapper3(key: "s")

## assert: test.rb
class Object
  def wrapper1: (*untyped, **Integer | String) -> Integer
  def wrapper2: (*untyped, **:sym | Integer) -> Integer
  def wrapper3: (*untyped, **Integer | String) -> (Integer | String)
end

## diagnostics: test.rb
(2,2)-(2,5): wrong type of arguments
(8,2)-(8,5): failed to resolve overloads
