# Release Guide

When a version bump lands on `master`, the [Release workflow](../.github/workflows/release.yml) publishes the gem and creates the GitHub release.

Update your local `master`, then follow one of the procedures below. `tool/bump.rb` bumps the patch version by default. Use `--minor` or `--major` for other releases.

## Release with a pull request

You need write access to ruby/typeprof and the [GitHub CLI](https://cli.github.com/), logged in with `gh auth login`.

1. Create a release pull request.

   ```sh
   ruby tool/bump.rb --pr
   ```

2. Review the pull request and merge it once CI passes.

## Release by pushing to master

Only repository admins can do this because `master` is protected.

1. Check that CI has passed on `master`.

2. Commit the version bump and push it.

   ```sh
   ruby tool/bump.rb
   git push https://github.com/ruby/typeprof master
   ```

## Troubleshooting

If the gem was published but the GitHub release is missing, create the release by hand. The workflow cannot be re-run because the gem version already exists.

```sh
gh release create vX.Y.Z --repo ruby/typeprof --verify-tag --generate-notes
```
