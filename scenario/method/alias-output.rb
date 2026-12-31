## update
class C
  def hello = "hi"
  alias greet hello
end

## assert
class C
  def hello: -> String
  alias greet hello
end

## update
# Alias of an alias
class C
  def hello = "hi"
  alias greet hello
  alias welcome greet
end

## assert
class C
  def hello: -> String
  alias greet hello
  alias welcome greet
end

## update
# Alias of a method of an included module
module Named
  def full_name = "Taro Yamada"
end

class User
  include Named
  alias name full_name
end

## assert
module Named
  def full_name: -> String
end
class User
  include Named
  alias name full_name
end

## update
# Alias of an inherited singleton method
class User
  class << self
    alias build new
  end
end

## assert
class User
  alias self.build self.new
end

## update
# Alias at the top level
alias original_puts puts

## assert
class Object
  alias original_puts puts
end

## update
# Alias of a method of Object in a module
module Sluggable
  alias to_param to_s
end

## assert
module Sluggable
  alias to_param to_s
end

## update
# Alias of a method of BasicObject in a module included in Object
module Identity
  alias id __id__
end

class Object
  include Identity
end

## assert
module Identity : BasicObject
  alias id __id__
end
class Object < BasicObject
  include Identity
end

## update
# RBS does not allow a method and an alias with the same name
class Printer
  def plain(text) = "* #{text}"

  if $stdout.tty?
    def highlight(text) = "\e[1m#{text}\e[0m"
  else
    alias highlight plain
  end
end

## assert
class Printer
  def plain: (untyped) -> String
  def highlight: (untyped) -> String
end
