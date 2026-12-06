## update
::TOP = 1

module M
  ::X = "str"
end

def check = [::TOP, ::X]

## assert
TOP: Integer
module M
  ::X: String
end
class Object
  def check: -> [Integer, String]
end

## update
module M
  module N
    ::M::N = 1
  end
end

## assert
module M
  module N
    ::M::N: (Integer | singleton(M::N))
  end
end
