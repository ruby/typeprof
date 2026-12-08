## update
class C
  define_method(:hello) { "hi" }
  define_method(:double) {|x| x * 2 }
end

C.new.hello
C.new.double(1)

## expected
class C
  def hello: -> String
  def double: (Integer) -> Integer
end

## assert
class C
end
