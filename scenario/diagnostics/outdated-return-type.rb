## update: test.rbs
class Sentence
  def to_s: -> String
end

## update: test.rb
class Sentence
  def initialize
    @words = []
  end

  def add(word)
    @words << word
  end

  def to_s
    @words
  end
end

Sentence.new.add("hello")

## diagnostics: test.rb
(11,4)-(11,10): expected: String; actual: Array[String]
