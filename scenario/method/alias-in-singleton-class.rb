## update
class User
  class << self
    def find = new
    alias lookup find
  end
end

def test = User.lookup

## assert
class User
  def self.find: -> User
end
class Object
  def test: -> User
end

## diagnostics
