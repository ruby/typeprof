## update
class Parser
  def initialize(tokens)
    @tokens = tokens
  end

  def parse_or
    left = parse_and
    left = [left, "||", parse_and] while accept("||")
    left
  end

  def parse_and
    left = parse_equal
    left = [left, "&&", parse_equal] while accept("&&")
    left
  end

  def parse_equal
    left = parse_add
    left = [left, "==", parse_add] while accept("==")
    left
  end

  def parse_add
    left = parse_mul
    left = [left, "+", parse_mul] while accept("+")
    left
  end

  def parse_mul
    left = parse_primary
    left = [left, "*", parse_primary] while accept("*")
    left
  end

  def parse_primary
    return @tokens.shift unless accept("(")
    expr = parse_or
    accept(")")
    expr
  end

  def accept(token)
    return false if @tokens.first != token
    @tokens.shift
    true
  end
end

## assert
class Parser
  def initialize: (untyped) -> void
  def parse_or: -> [[untyped, String, untyped], String, [untyped, String, untyped]]
  def parse_and: -> [[untyped, String, untyped], String, [untyped, String, untyped]]
  def parse_equal: -> [[untyped, String, untyped], String, [untyped, String, untyped]]
  def parse_add: -> [[untyped, String, untyped], String, [untyped, String, untyped]]
  def parse_mul: -> [[untyped, String, untyped], String, [untyped, String, untyped]]
  def parse_primary: -> [[untyped, String, untyped], String, [untyped, String, untyped]]
  def accept: (String) -> bool
end
