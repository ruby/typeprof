## update
module A
end

module B
  include A
end

module A
  include B
end

class C
  include A
  def foo = bar
end

## raises
SystemStackError

## assert
module A
  include B
end
module B
  include A
end
module A
  include B
end
class C
  include A
  def foo: -> untyped
end
