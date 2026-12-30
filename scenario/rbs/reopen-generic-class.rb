## update: test.rb
class Array
  def second = self[1]
end

class Hash
  def symbolize_keys = transform_keys(&:to_sym)
end

module Enumerable
  def many? = count > 1
end

## assert
class Array[unchecked out E]
  def second: -> untyped
end
class Hash[unchecked out K, unchecked out V]
  def symbolize_keys: -> Hash[untyped, untyped]
end
module Enumerable[unchecked out E]
  def many?: -> bool
end
