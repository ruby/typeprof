## update
class Foo
  def あ
    1
  end

  def +(other)
    other
  end

  def `(cmd)
    cmd
  end
end

## assert
class Foo
  def `あ`: -> Integer
  def +: (untyped) -> untyped
  def `: (untyped) -> untyped
end
