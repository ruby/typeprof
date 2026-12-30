## update: test0.rb
if File.method_defined?(:pread)
  Reader = File
else
  class Reader
    def pread(len, offset) = "str"
  end
end

## update: test1.rb
ParseError = Class.new(StandardError)

## update: test2.rb
class ParseError
  def line = 1
end

## assert: test0.rb
class Reader
  def pread: (untyped, untyped) -> String
end

## assert: test1.rb

## assert: test2.rb
class ParseError
  def line: -> Integer
end
