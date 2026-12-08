## update: test.rb
Foo = Struct.new(:foo) do
  def foo?
    !!foo
  end

  private

  def not_foo?
    !foo
  end
end

## expected
class Foo < Struct[untyped]
  def foo: -> untyped
  def foo?: -> bool
  private
  def not_foo?: -> bool
end

## assert: test.rb
class Foo
  def foo: -> untyped
  def foo=: (untyped) -> untyped
  def initialize: (?untyped) -> void
  def self.[]: (?untyped) -> Foo
  def foo?: -> untyped
  def not_foo?: -> untyped
end
