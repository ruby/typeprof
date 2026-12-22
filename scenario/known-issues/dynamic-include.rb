## update
class Foo
  x = Module.new
  include x # should be warned
  include *[x] # should be warned
end

## expected
should be warned

## diagnostics
