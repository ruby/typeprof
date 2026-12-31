## update
module Types
  class Array
  end

  class Tuple
    # Without `::`, the return type would mean `Types::Array[String]`
    def names = [:id, :name].map {|name| name.to_s }
  end
end

## assert
module Types
  class Array
  end
  class Tuple
    def names: -> ::Array[String]
  end
end

## update
module Types
  class Array
  end

  class Enum
    # `*String`, not `*::Array[String]`
    def initialize(*values)
      @values = values
    end
  end
end

Types::Enum.new("draft", "published")

## assert
module Types
  class Array
  end
  class Enum
    def initialize: (*String) -> void
  end
end

## update
module Debugger
  class Method
  end

  class Proc
  end

  class Console
    def printer = method(:puts)
    def formatter = ->(value) { value.inspect }
  end
end

## assert
module Debugger
  class Method
  end
  class Proc
  end
  class Console
    def printer: -> ::Method
    def formatter: -> ::Proc
  end
end

## update
# Without `::`, `Report::Printable` in this module would mean `Report::Report::Printable`
module Report
  module Printable
  end

  class Report
    include Printable
  end

  class MonthlyReport < Report
  end
end

## assert
module Report
  module Printable
  end
  class Report
    include ::Report::Printable
  end
  class MonthlyReport < ::Report::Report
  end
end
