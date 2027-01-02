## update
def to_header_value(value)
  value.kind_of?(Array) ? value.join(", ") : value
end

to_header_value("text/html")
to_header_value(["gzip", "deflate"])

## diagnostics
## assert
class Object
  def to_header_value: (String | [String, String]) -> String
end
