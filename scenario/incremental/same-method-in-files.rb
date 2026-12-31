## update: terminal/plain.rb
# Only one of terminal/plain.rb and terminal/tty.rb is loaded
class Terminal
  def columns = nil
end

## update: terminal/tty.rb
class Terminal
  def columns = `tput cols`.to_i
  def clear = print("\e[H\e[2J")
end

## assert: terminal/plain.rb
class Terminal
  def columns: -> Integer?
end

## assert: terminal/tty.rb
class Terminal
  def clear: -> nil
end

## update: terminal/plain.rb
class Terminal
  def columns = 80
end

## assert: terminal/plain.rb
class Terminal
  def columns: -> Integer
end

## assert: terminal/tty.rb
class Terminal
  def clear: -> nil
end
