## update
module Kernel
  alias original_require require

  def require(path)
    original_require(path)
  end
end

## assert
module Kernel
  alias original_require require
end

## update
# The core RBS declares `IO#tty?` as an alias of `IO#isatty`
class IO
  def tty? = true
  def color? = tty?
end

## assert
class IO
  def color?: -> bool
end
