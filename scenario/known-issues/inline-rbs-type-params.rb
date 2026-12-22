## update
class C
  #: [T] (T) -> T
  def id(x) = x
end

## expected
class C
  def id: [T] (T) -> T
end

## assert
class C
  def id: (var[T]) -> var[T]
end
