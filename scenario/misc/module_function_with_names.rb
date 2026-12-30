## update
module Temperature
  def to_celsius(fahrenheit) = (fahrenheit - 32) / 1.8
  def to_fahrenheit(celsius) = celsius * 1.8 + 32

  module_function :to_celsius, :to_fahrenheit
end

Temperature.to_celsius(212.0)
Temperature.to_fahrenheit(100.0)

## assert
module Temperature
  def to_celsius: (Float) -> Float
  def self.to_celsius: (Float) -> Float
  def to_fahrenheit: (Float) -> Float
  def self.to_fahrenheit: (Float) -> Float
end

## diagnostics

## update
module Temperature
  module_function def to_celsius(fahrenheit) = (fahrenheit - 32) / 1.8
end

Temperature.to_celsius(212.0)

## assert
module Temperature
  def to_celsius: (Float) -> Float
  def self.to_celsius: (Float) -> Float
end

## diagnostics
