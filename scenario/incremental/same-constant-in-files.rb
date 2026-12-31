## update: terminal/plain.rb
# Only one of terminal/plain.rb and terminal/tty.rb is loaded
class Terminal
  COLUMNS = nil
end

## update: terminal/tty.rb
class Terminal
  COLUMNS = `tput cols`.to_i
end

## assert: terminal/plain.rb
class Terminal
  COLUMNS: Integer?
end

## assert: terminal/tty.rb
class Terminal
end

## update: terminal/plain.rb
class Terminal
  COLUMNS = 80
end

## assert: terminal/plain.rb
class Terminal
  COLUMNS: Integer
end

## assert: terminal/tty.rb
class Terminal
end
