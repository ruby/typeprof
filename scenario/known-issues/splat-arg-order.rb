## update
class C
  def check = take(*gen)
  def gen = [1, "str"]
  def take(a, b) = a
end

## expected
class C
  def check: -> (Integer | String)
  def gen: -> [Integer, String]
  def take: (Integer | String, Integer | String) -> (Integer | String)
end

## assert
class C
  def check: -> untyped
  def gen: -> [Integer, String]
  def take: (untyped, untyped) -> untyped
end
