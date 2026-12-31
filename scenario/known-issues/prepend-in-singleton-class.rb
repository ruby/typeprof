## update: config.rb
module EnvOverride
  def log_level = :debug
end

class Config
  class << self
    prepend EnvOverride

    def log_level = :info
  end
end

## update: test.rb
def test = Config.log_level

## expected
class Object
  def test: -> :debug
end

## assert: test.rb
class Object
  def test: -> :info
end
