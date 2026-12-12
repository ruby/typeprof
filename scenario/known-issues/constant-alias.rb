## update
module M
  CONST = 1
end

Alias = M

def test = Alias::CONST

## expected
module M
  CONST: Integer
end
Alias: singleton(M)
class Object
  def test: -> Integer
end

## assert
module M
  CONST: Integer
end
Alias: singleton(M)
class Object
  def test: -> untyped
end

## update
class Base
  def hello = :hi
end

Alias = Base

class Foo < Alias
end

def test = Foo.new.hello

## expected
class Base
  def hello: -> :hi
end
Alias: singleton(Base)
class Foo < Base
end
class Object
  def test: -> :hi
end

## assert
class Base
  def hello: -> :hi
end
Alias: singleton(Base)
class Foo # failed to identify its superclass
end
class Object
  def test: -> untyped
end
