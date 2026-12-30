## update
module Temperature
  def to_celsius(fahrenheit) = (fahrenheit - 32) / 1.8
  def to_fahrenheit(celsius) = celsius * 1.8 + 32

  module_function :to_celsius
end

def main = [Temperature.to_celsius(212.0), Temperature.to_fahrenheit(100.0)]

## assert
module Temperature
  def to_celsius: (Float) -> Float
  def self.to_celsius: (Float) -> Float
  def to_fahrenheit: (untyped) -> untyped
end
class Object
  def main: -> [Float, untyped]
end

## update
module Temperature
  def to_celsius(fahrenheit) = (fahrenheit - 32) / 1.8
  def to_fahrenheit(celsius) = celsius * 1.8 + 32

  module_function :to_celsius, :to_fahrenheit
end

def main = [Temperature.to_celsius(212.0), Temperature.to_fahrenheit(100.0)]

## assert
module Temperature
  def to_celsius: (Float) -> Float
  def self.to_celsius: (Float) -> Float
  def to_fahrenheit: (Float) -> Float
  def self.to_fahrenheit: (Float) -> Float
end
class Object
  def main: -> [Float, Float]
end

## update
module Temperature
  def to_celsius(fahrenheit) = (fahrenheit - 32) / 1.8
  def to_fahrenheit(celsius) = celsius * 1.8 + 32
end

def main = [Temperature.to_celsius(212.0), Temperature.to_fahrenheit(100.0)]

## assert
module Temperature
  def to_celsius: (untyped) -> untyped
  def to_fahrenheit: (untyped) -> untyped
end
class Object
  def main: -> [untyped, untyped]
end
