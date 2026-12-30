## update: test0.rb
def receiver = 1
def method_name = :to_s

## update: test1.rb
def check
  receiver.send(method_name)
end

## assert: test1.rb
class Object
  def check: -> String
end

## update: test0.rb
def receiver = 1
def method_name = :succ

## assert: test1.rb
class Object
  def check: -> Integer
end

## update: test0.rb
def receiver = "str"
def method_name = :succ

## assert: test1.rb
class Object
  def check: -> String
end

## update: test0.rb
def receiver = "str"
def method_name = :unknown

## diagnostics: test1.rb
(2,11)-(2,15): undefined method: String#unknown

## update: test1.rb
# Move the call to the next line
def check
  receiver.send(method_name)
end

## diagnostics: test1.rb
(3,11)-(3,15): undefined method: String#unknown

## update: test0.rb
def receiver = "str"
def method_name = :succ

## diagnostics: test1.rb
