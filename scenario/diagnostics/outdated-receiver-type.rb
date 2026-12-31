## update
class Cart
  def initialize
    @items = []
  end

  def add(name)
    @items << name
  end

  def size
    @items.lenght # typo
  end
end

Cart.new.add("apple")

## diagnostics
(11,11)-(11,17): undefined method: Array[String]#lenght
