## update
def target_paths(with_test)
  paths = with_test ? ["lib", "test"] : "lib"
  paths = [paths] if paths.is_a?(String)
  paths
end

## assert
class Object
  def target_paths: (untyped) -> ([String, String] | [String])
end
