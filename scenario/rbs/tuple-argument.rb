## update: test.rbs
class Object
  def resize: ([Integer, Integer]) -> void
end

## update: test.rb
def forget_height
  resize(100)
end

## diagnostics: test.rb
(2,2)-(2,8): wrong type of arguments

## update: test.rb
def resize_to(geometry)
  resize(geometry.split("x").map { |s| Integer(s) })
end

resize_to("640x480")

## diagnostics: test.rb

## update: test.rb
def forget_to_convert(geometry)
  resize(geometry.split("x"))
end

forget_to_convert("640x480")

## diagnostics: test.rb
(2,2)-(2,8): wrong type of arguments
