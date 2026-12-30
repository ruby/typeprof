## update: test.rb
class User
  attr_accessor :id, :name
  attr_writer :password
end

user = User.new
user.name = "Alice"
#    ^[A]
user.password = "secret"
#    ^[B]

## definition: [A]
test.rb:(2,21)-(2,26)

## definition: [B]
test.rb:(3,14)-(3,23)
