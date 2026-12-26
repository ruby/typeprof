## update
def apply_to(value)
  yield value
end

def main
  apply_to("1", &:to_i)
end

## diagnostics

## update
def apply_to(value)
  yield value
end

def main
  apply_to(:sym, &:to_i)
end

## diagnostics
(2,2)-(2,13): undefined method: :sym#to_i
