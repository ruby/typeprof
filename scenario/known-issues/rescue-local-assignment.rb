## update
def foo
  x = :start
  begin
    1
  rescue
    x = :rescue
  end
  x
end

## expected
class Object
  def foo: -> (:rescue | :start)
end

## assert
class Object
  def foo: -> :rescue
end

## update
def foo
  x = :start
  begin
    1
  rescue
    x = :rescue
  else
    x = :else
  end
  x
end

## expected
class Object
  def foo: -> (:else | :rescue)
end

## assert
class Object
  def foo: -> :else
end

## update
def foo
  e = :before
  begin
    1
  rescue ArgumentError => e
    2
  end
  e
end

## expected
class Object
  def foo: -> (:before | ArgumentError)
end

## assert
class Object
  def foo: -> ArgumentError
end
