## update
def gen = [1]

def to_rbs
  ary = []
  ary.append(*gen)
end

def take(*a) = a
def to_ruby = take(*gen)

## assert
class Object
  def gen: -> [Integer]
  def to_rbs: -> Array[Integer]
  def take: (*Integer) -> Array[Integer]
  def to_ruby: -> Array[Integer]
end

## update
def gen = ["str"]

def to_rbs
  ary = []
  ary.append(*gen)
end

def take(*a) = a
def to_ruby = take(*gen)

## assert
class Object
  def gen: -> [String]
  def to_rbs: -> Array[String]
  def take: (*String) -> Array[String]
  def to_ruby: -> Array[String]
end
