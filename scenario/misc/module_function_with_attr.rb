## update
module Renderer
  attr_accessor :debug
  module_function :debug, :debug=
end

Renderer.debug = true
Renderer.debug

## assert
module Renderer
  def debug: -> untyped
  def self.debug: -> true
  def debug=: (untyped) -> untyped
  def self.debug=: (true) -> true
end

## diagnostics

## update
module Renderer
  attr_reader :format
  attr_writer :output
  module_function :format, :output=

  @format = "pdf"
end

Renderer.output = "out.pdf"
Renderer.format

## assert
module Renderer
  def format: -> untyped
  def self.format: -> String
  def output=: (untyped) -> untyped
  def self.output=: (String) -> String
end

## diagnostics
