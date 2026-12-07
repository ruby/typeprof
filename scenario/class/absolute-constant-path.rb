## update
class ::Foo
  def foo = 1
end

## assert
class Foo
  def foo: -> Integer
end

## update
module M
  class ::Bar
    def bar = 1
  end
end

## assert
module M
  class ::Bar
    def bar: -> Integer
  end
end

## update
module M
end

class ::M::Baz
  def baz = 1
end

## assert
module M
end
class M::Baz
  def baz: -> Integer
end

## update
class Foo
end

module M
  class << ::Foo
    def foo = 1
  end
end

## assert
class Foo
end
module M
  class ::Foo
    def self.foo: -> Integer
  end
end

## update
module ::Foo
  def foo = 1
end

## assert
module Foo
  def foo: -> Integer
end

## update
module M
  class ::M::Baz
    def baz = 1
  end
end

## assert
module M
  class Baz
    def baz: -> Integer
  end
end

## update
module M
  module ::M
    def foo = 1
  end
end

## assert
module M
  module ::M
    def foo: -> Integer
  end
end

## update
class Foo
  class Bar
    class << ::Foo
      def foo = 1
    end
  end
end

## assert
class Foo
  class Bar
    class ::Foo
      def self.foo: -> Integer
    end
  end
end

## update
class Foo
end

class << ::Foo
  class ::Bar
    def bar = 1
  end
end

## assert
class Foo
end
class Foo
  class ::Bar
    def bar: -> Integer
  end
end

## update
module M
  class Foo
  end

  class << ::M::Foo
    class ::M::Foo::Bar
      def bar = 1
    end
  end
end

## assert
module M
  class Foo
  end
  class Foo
    class Bar
      def bar: -> Integer
    end
  end
end

## update
S = Struct.new(:a) do
  class ::Baz
    def baz = 1
  end
end

## assert
class S
  def a: -> untyped
  def a=: (untyped) -> untyped
  def initialize: (?untyped) -> void
  def self.[]: (?untyped) -> S
  class ::Baz
    def baz: -> Integer
  end
end

## update
module M
  S = Struct.new(:a) do
    class ::M::S::Baz
      def baz = 1
    end
  end
end

## assert
module M
  class S
    def a: -> untyped
    def a=: (untyped) -> untyped
    def initialize: (?untyped) -> void
    def self.[]: (?untyped) -> M::S
    class Baz
      def baz: -> Integer
    end
  end
end

## update
module M
  class Bar
  end

  class ::Bar < Bar
    def bar = 1
  end
end

## assert
module M
  class Bar
  end
  class ::Bar < M::Bar
    def bar: -> Integer
  end
end

## diagnostics
