## update: test.rbs
class Object
  def foo: [A] (a: A) -> A
         | (b: Integer) -> :b
end

## update: test.rb
def wrapper(...)
  foo(...)
end

wrapper(a: 1)
wrapper(a: "s")
wrapper(b: 2)

## assert: test.rb
class Object
  def wrapper: (*untyped, **Integer | String) -> (:b | Integer | String)
end

## diagnostics
