## update
def hash_lit = { a: 1, b: "str" }
def array_lit = [1, "str"]
def rescue_classes
  1
rescue ArgumentError, TypeError => e
  e
end

## update
def hash_lit = { a: 1 }
def array_lit = [1]
def rescue_classes
  1
rescue ArgumentError => e
  e
end

## assert
class Object
  def hash_lit: -> { a: Integer }
  def array_lit: -> [Integer]
  def rescue_classes: -> (ArgumentError | Integer)
end
