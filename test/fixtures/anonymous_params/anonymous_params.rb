def foo(a, *, k: 1, **)
  a
end

def bar(...)
  foo(...)
end

def baz(a, *rest, **)
  rest
end

foo("str")
bar("str")
baz("str", 1)
