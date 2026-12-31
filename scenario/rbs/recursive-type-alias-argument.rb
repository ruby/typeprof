## update: test.rbs
class Object
  type context = [context, String] | nil
  def resolve: (context) -> String
end

## update: test.rb
def resolve_from_root
  resolve(nil)
end

## diagnostics: test.rb
