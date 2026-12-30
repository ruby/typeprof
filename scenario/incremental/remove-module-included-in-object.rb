## update: core_ext.rb
module Blank
  def blank? = false
end

module Present
  def present? = true
end

## update: object.rb
class Object
  include Blank
  include Present
end

## update: test.rb
class Foo
  def foo = [blank?, present?]
end

## assert: test.rb
class Foo
  def foo: -> [false, true]
end

## update: core_ext.rb

## assert: test.rb
class Foo
  def foo: -> [untyped, untyped]
end

## diagnostics: test.rb
(2,13)-(2,19): undefined method: Foo#blank?
(2,21)-(2,29): undefined method: Foo#present?
