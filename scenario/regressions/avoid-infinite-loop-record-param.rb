## update: test.rbs
class Foo
  def check: ({ a: Integer }) -> { a: Integer }
end

## update: test.rb
class Foo
  def check(x) = x
end

## assert
class Foo
  def check: ({ a: Integer }) -> { a: Integer }
end
