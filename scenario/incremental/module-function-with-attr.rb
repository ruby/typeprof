## update
module Renderer
  attr_accessor :debug
  module_function :debug
end

def main
  Renderer.debug = true
  Renderer.debug
end

## assert
module Renderer
  def debug: -> untyped
  def self.debug: -> untyped
  def debug=: (untyped) -> untyped
end
class Object
  def main: -> untyped
end

## update
module Renderer
  attr_accessor :debug
  module_function :debug, :debug=
end

def main
  Renderer.debug = true
  Renderer.debug
end

## assert
module Renderer
  def debug: -> untyped
  def self.debug: -> true
  def debug=: (untyped) -> untyped
  def self.debug=: (true) -> true
end
class Object
  def main: -> true
end

## update
module Renderer
  attr_accessor :debug
end

def main
  Renderer.debug = true
  Renderer.debug
end

## assert
module Renderer
  def debug: -> untyped
  def debug=: (untyped) -> untyped
end
class Object
  def main: -> untyped
end
