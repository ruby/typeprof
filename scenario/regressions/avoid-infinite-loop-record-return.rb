## update: test.rb
def options(node)
  return unless node
  node.options || options(node.parent).to_h
end

## assert
class Object
  def options: (untyped) -> (Hash[Symbol, untyped] | {  })?
end
