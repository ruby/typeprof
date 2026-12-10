## update: test.rbs
class A
  def foo: ({ "name" => String, :"data-id" => Integer, id: Integer }) -> void
end

## update: test.rb
def test
  A.new.foo({})
#       ^[A]
end

## hover: [A]
A#foo : ({ "name" => String, :"data-id" => Integer, id: Integer }) -> void
