## update
def foo(x = yield)
  x
end

def bar(a, k: yield(a), &b)
  k
end

foo { 1 }
bar("str") {|s| s }

## assert
class Object
  def foo: (?Integer) { () -> Integer } -> Integer
  def bar: (String, ?k: String) { (String) -> String } -> String
end
