## update
module M
  def hello = :module
end

class C
  prepend M

  def hello = :class
end

def test = C.new.hello

## assert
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

## update
module M
  def hello = :module
end

class C
  prepend M
end

def test = C.new.hello

## assert
module M
  def hello: -> :module
end
class C
  prepend M
end
class Object
  def test: -> :module
end

## update
# `prepend` in `class << self` does not affect instance methods
module M
  def hello = :module
end

class C
  class << self
    prepend M
  end

  def hello = :class
end

def test = C.new.hello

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
