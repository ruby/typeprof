#!/usr/bin/env ruby

require "optparse"
require_relative "../lib/typeprof/version"

REPO = "ruby/typeprof"

create_pr = false
bump_kind = :patch

OptionParser.new do |opts|
  opts.banner = "Usage: ruby tool/bump.rb [--minor|--major] [--pr]"
  opts.on("--minor", "Bump minor version") { bump_kind = :minor }
  opts.on("--major", "Bump major version") { bump_kind = :major }
  opts.on("--pr", "Create a release pull request") { create_pr = true }
end.parse!

maj, min, pat = TypeProf::VERSION.split(".").map(&:to_i)
nextver = case bump_kind
  when :patch then "#{maj}.#{min}.#{pat + 1}"
  when :minor then "#{maj}.#{min + 1}.0"
  when :major then "#{maj + 1}.0.0"
  end

branch = "master"
Dir.chdir(File.expand_path("..", __dir__)) do
  abort "must be on master" unless `git rev-parse --abbrev-ref HEAD`.strip == "master"
  abort "working tree not clean" unless `git status --porcelain`.empty?

  if create_pr
    system("git fetch https://github.com/#{REPO} master", exception: true)
    base = `git rev-parse HEAD`.strip
    abort "master is not up to date with #{REPO}" unless base == `git rev-parse FETCH_HEAD`.strip

    prev_tag = `gh api repos/#{REPO}/releases/latest --jq .tag_name`.strip
    abort "failed to get the latest release" unless $?.success?

    notes = IO.popen(%W[
      gh api repos/#{REPO}/releases/generate-notes
      -f tag_name=v#{nextver} -f previous_tag_name=#{prev_tag} -f target_commitish=#{base}
      --jq .body
    ], &:read)
    abort "failed to generate the release notes" unless $?.success?
    # This link is broken until the new tag is pushed.
    notes = notes.sub(/^\*\*Full Changelog\*\*:.*/, "").strip

    branch = "release-from-#{prev_tag}"
    system("git switch -c #{branch}", exception: true)
  end

  version_file = "lib/typeprof/version.rb"
  File.write(version_file, File.read(version_file).sub(/VERSION = "[^"]+"/, %(VERSION = "#{nextver}")))
  system("bundle install", exception: true)
  system("git add -u", exception: true)
  system("git commit -m 'Bump version to v#{nextver}'", exception: true)

  if create_pr
    body = <<~BODY
      Merging this pull request publishes v#{nextver} to RubyGems.org.

      [Changes since #{prev_tag}](https://github.com/#{REPO}/compare/#{prev_tag}...#{base})

      ## Release notes

      ```
      #{notes}
      ```
    BODY

    system("git push -u origin #{branch}", exception: true)
    system("gh", "pr", "create", "--repo", REPO, "--base", "master",
           "--title", "Bump version to v#{nextver}", "--body", body, exception: true)
  end
end

puts "Bumped to v#{nextver} (on #{branch})."
