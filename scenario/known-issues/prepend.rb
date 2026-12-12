## update
module M
  def hello = :module
end

class C
  prepend M

  def hello = :class
end

def test = C.new.hello

## expected
module M
  def hello: -> :module
end
class C
  prepend M
  def hello: -> :class
end
class Object
  def test: -> :module
end

## assert
module M
  def hello: -> :module
end
class C
  def hello: -> :class
end
class Object
  def test: -> :class
end

## update
module M
  def hello = :module
end

class C
  prepend M
end

def test = C.new.hello

## expected
module M
  def hello: -> :module
end
class C
  prepend M
end
class Object
  def test: -> :module
end

## assert
module M
  def hello: -> :module
end
class C
end
class Object
  def test: -> untyped
end
