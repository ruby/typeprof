## update
class Terminal
  if ENV["NO_COLOR"]
    def color(code) = nil
  else
    def color(code) = "\e[#{ code }m"
  end
end

Terminal.new.color(31)

## assert
class Terminal
  def color: (Integer) -> String?
end

## update
class Stack
  if RUBY_VERSION >= "3.0"
    def use(name, *args, **options)
      "#{ name } #{ args } #{ options }"
    end
  else
    def use(name, *args)
      "#{ name } #{ args }"
    end
  end
end

Stack.new.use("cache", 60)

## assert
class Stack
  def use: (String, *Integer, **untyped) -> String | (String, *Integer) -> String
end

## update
class Source
  if String.method_defined?(:encode)
    def initialize(text)
      @text = text.encode("UTF-8")
    end
  else
    def initialize(text)
      @text = text
    end
  end
end

Source.new("puts 1")

## assert
class Source
  def initialize: (String) -> void
end
