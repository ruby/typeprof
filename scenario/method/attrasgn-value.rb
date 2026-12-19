## update
class C
  def foo
    1
  end

  def foo=(x)
    :ret
  end

  def [](k)
    1
  end

  def []=(k, v)
    :ret
  end
end

def check_attrasgn
  c = C.new
  c.foo = 1
end

def check_index_asgn
  c = C.new
  c[:a] = 1
end

def check_op_attrasgn
  c = C.new
  c.foo += 2
end

def check_op_index_asgn
  c = C.new
  c[:a] += 2
end

def check_or_attrasgn
  c = C.new
  c.foo ||= "str"
end

def check_and_index_asgn
  c = C.new
  c[:a] &&= "str"
end

def check_index_asgn_call
  c = C.new
  c.[]=(:a, 1)
end

def check_attrasgn_send
  c = C.new
  c.send(:foo=, 1)
end

def check_safe_attrasgn(c)
  c&.foo = "str"
end
check_safe_attrasgn(nil)
check_safe_attrasgn(C.new)

## assert
class C
  def foo: -> Integer
  def foo=: (Integer | String) -> :ret
  def []: (:a) -> Integer
  def []=: (:a, Integer | String) -> :ret
end
class Object
  def check_attrasgn: -> Integer
  def check_index_asgn: -> Integer
  def check_op_attrasgn: -> Integer
  def check_op_index_asgn: -> Integer
  def check_or_attrasgn: -> (Integer | String)
  def check_and_index_asgn: -> (Integer | String)
  def check_index_asgn_call: -> :ret
  def check_attrasgn_send: -> :ret
  def check_safe_attrasgn: (C?) -> String?
end
