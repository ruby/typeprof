## update
class C
  def hello = "hi"
  alias_method :greet, :hello
end

C.new.greet

## expected
class C
  def hello: -> String
  alias greet hello
end

## assert
class C
  def hello: -> String
end

## update
# TypeProf does not support `define_method`
class C
  define_method(:hello) { "hi" }
  alias greet hello
end

## expected
class C
  def hello: -> String
  alias greet hello
end

## assert
class C
end

## update
# RBS does not allow two aliases with the same name
class Stopwatch
  def wall_time = 1.0
  def cpu_time = 0.5

  if ENV["USE_CPU_TIME"]
    alias elapsed cpu_time
  else
    alias elapsed wall_time
  end
end

## expected
class Stopwatch
  def wall_time: -> Float
  def cpu_time: -> Float
  def elapsed: -> Float
end

## assert
class Stopwatch
  def wall_time: -> Float
  def cpu_time: -> Float
end

## update
# The module is printed with `: BasicObject`, which does not have `inspect`
module Describable
  alias describe inspect
end

class Object
  include Describable
end

## expected
module Describable : BasicObject
  def describe: -> String
end
class Object < BasicObject
  include Describable
end

## assert
module Describable : BasicObject
end
class Object < BasicObject
  include Describable
end
