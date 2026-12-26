## update: test.rbs
class A
  attr_accessor bar: String
end

## update: test.rb
def get = A.new.bar

def set
  a = A.new
  a.bar = :sym
end

## diagnostics: test.rb
(5,4)-(5,7): wrong type of arguments

## update: test.rbs
class A
end

## assert: test.rb
class Object
  def get: -> untyped
  def set: -> :sym
end

## diagnostics: test.rb
(1,16)-(1,19): undefined method: A#bar
(5,4)-(5,7): undefined method: A#bar=
