## update
def tree(path)
  { path: path, children: children(path) }
end

def children(dir)
  Dir.glob("#{dir}/*").map {|path| tree(path) }
end

tree("lib")

## assert
class Object
  def tree: (String) -> { path: String, children: Array[untyped] }
  def children: (String) -> Array[{ path: String, children: untyped }]
end
