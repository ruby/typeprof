## update
def foo
  :normal
rescue => e
  e
end

## expected
class Object
  def foo: -> (:normal | StandardError)
end

## assert
class Object
  def foo: -> :normal
end

## update
ERRORS = [ArgumentError, TypeError]

def foo
  :normal
rescue *ERRORS => e
  e
end

## expected
ERRORS: [singleton(ArgumentError), singleton(TypeError)]
class Object
  def foo: -> (:normal | ArgumentError | TypeError)
end

## assert
ERRORS: [singleton(ArgumentError), singleton(TypeError)]
class Object
  def foo: -> :normal
end
