## update
def foo = { "@context": "x", "data-id": 1, "ok?": true, "1st": nil, id: 2 }

## assert
class Object
  def foo: -> { :@context => String, :"data-id" => Integer, :ok? => true, :"1st" => nil, id: Integer }
end
