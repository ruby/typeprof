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
