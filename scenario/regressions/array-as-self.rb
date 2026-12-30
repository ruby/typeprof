## update
class Array
  def quote
    each {|s| s.quote }
  end
end

## assert
class Array[unchecked out E]
  def quote: -> Array[untyped]
end
