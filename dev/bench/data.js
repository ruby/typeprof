window.BENCHMARK_DATA = {
  "lastUpdate": 1798906732141,
  "repoUrl": "https://github.com/ruby/typeprof",
  "entries": {
    "Analysis time": [
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "62c7d8d9cd6d407d8e62c8b685d3866dff6e7749",
          "message": "Add a benchmark workflow for real-world projects (#449)\n\nThe scenario tests only cover small inputs, so nothing caught a change\nthat slowed the analysis down or dropped type coverage on real code.\nTrack both over time, so that a gradual regression is visible.\n\nThe same script runs on pull requests, where only a crash or a hang\nfails the job. It replaces the dog bench step, which analyzed only\nTypeProf's own source; tool/dog_bench.rb stays for ad-hoc profiling.",
          "timestamp": "2026-09-01T19:38:51+09:00",
          "tree_id": "da6224576cbd4f6afddd430f6f1437a669106009",
          "url": "https://github.com/ruby/typeprof/commit/62c7d8d9cd6d407d8e62c8b685d3866dff6e7749"
        },
        "date": 1788259246159,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.93,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 2.73,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 15.11,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 70.89,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1eef91dff8e1aff2050edb8c466cb07b888d7ce8",
          "message": "Bump version to v0.33.0 (#475)",
          "timestamp": "2026-09-03T23:48:35+09:00",
          "tree_id": "1f15a0d158cd5f960c5de1c584fefea2dd0a83c1",
          "url": "https://github.com/ruby/typeprof/commit/1eef91dff8e1aff2050edb8c466cb07b888d7ce8"
        },
        "date": 1788447042214,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.38,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.18,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 17.62,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 78.51,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "51983447+ahogappa@users.noreply.github.com",
            "name": "ahogappa",
            "username": "ahogappa"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7d668de074014fa08c2e4aa295a8d450adafb19c",
          "message": "Accept a Prism::ParseResult as input in place of Ruby source text (#476)\n\nService#update_rb_ast(path, parse_result) analyzes a Ruby file from a\nPrism::ParseResult that the caller has already produced. The path plays\nthe same role as before: it identifies the file, and re-submitting the\nsame path replaces the previous analysis with a diff against it.\nupdate_rb_file now reads and parses, then delegates to it.\n\nAST.parse_rb is split so the Prism.parse call is separate from building\nthe ProgramNode (AST.build_rb). A ParseResult is required rather than a\nbare Prism node because comments (`#:` annotations, `typeprof:ignore`)\nand the Prism::Source used for position encoding are only reachable\nthrough it.\n\n\nClaude-Session: https://claude.ai/code/session_01KHWGVBXpPwoYJ5QsDHLMro\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-09-07T23:27:07+09:00",
          "tree_id": "d12cd82a72416cefd78968ffd7dbb44290e668c6",
          "url": "https://github.com/ruby/typeprof/commit/7d668de074014fa08c2e4aa295a8d450adafb19c"
        },
        "date": 1788791348736,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.55,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.13,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 17.84,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 81.64,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9eb87fbd5ea914263e50cb77daa9464f29c79aef",
          "message": "Resolve type variables of a reopened declaration by position (#477)\n\n* Resolve type variables of a reopened declaration by position\n\nRBS 4.1 renamed the core's type parameters, e.g. `Array[Elem]` to\n`Array[E]`, but RBS files in rbs collections (activesupport, the rbs gem's\nown shims) still reopen them as `Array[Elem]`, which RBS allows. TypeProf\nlooked up type variables only by the names of the first declaration, so\nusing it with such a collection crashed with \"unknown type variable:\nElem\". Let SigTyVarNode fall back to the name at the same position in the\nmodule entity, which also makes the shim workaround in 91bd108a\nunnecessary.\n\n* Resolve a declaration's type parameters by position only\r\n\r\nTrying the name first got `class Hash[V, K]; def key_of: () -> V` wrong\r\nwhen the reopened declaration swaps the names.\n\nCo-authored-by: Yusuke Endoh <mame@ruby-lang.org>\n\n---------\n\nCo-authored-by: Yusuke Endoh <mame@ruby-lang.org>",
          "timestamp": "2026-09-09T11:57:31+09:00",
          "tree_id": "08a0d80cd1e003e5c415d6959c7f300cb4a461ba",
          "url": "https://github.com/ruby/typeprof/commit/9eb87fbd5ea914263e50cb77daa9464f29c79aef"
        },
        "date": 1788922785036,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 5.03,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.6,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 23.09,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 86.05,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "27eaeda533b59ce260a66ae9cf1a727bd1d7c325",
          "message": "Bump version to v0.33.1 (#478)",
          "timestamp": "2026-09-09T12:08:12+09:00",
          "tree_id": "b7cc4f58ae1b9657216d19ef2fc60a1777ad1df4",
          "url": "https://github.com/ruby/typeprof/commit/27eaeda533b59ce260a66ae9cf1a727bd1d7c325"
        },
        "date": 1788923431382,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.7,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.34,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 21.16,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 87.96,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "68f047980980345ca600df4b4ba9779a565ced6d",
          "message": "Give the RBS instance type its type arguments (#480)\n\nType.default_param_map built the `*instance` entry with an empty argument\nlist, so a singleton method declared to return `instance` lost its type\narguments, and crashed when that result reached a type variable check\n(SigTyVarNode#typecheck got nil instead of an actual argument). After\nbase_type the receiver is always an Instance or a Singleton, so\nget_instance_type is always defined.\n\n    table = Hash[[[\"a\", \"b\"]]]  # Hash.[] is declared as `-> instance`\n    \"foo\".gsub(/o/, table)      # gsub takes `hash[String, _ToS]`",
          "timestamp": "2026-09-12T13:35:34+09:00",
          "tree_id": "f28ba924cf9b4c7917d8e2ba8f9030e18defb4d4",
          "url": "https://github.com/ruby/typeprof/commit/68f047980980345ca600df4b4ba9779a565ced6d"
        },
        "date": 1789187850874,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.22,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.03,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 17.51,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 78.24,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "51983447+ahogappa@users.noreply.github.com",
            "name": "ahogappa",
            "username": "ahogappa"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "74f9bd8038caaeb29b9ecf7176998f5008afade1",
          "message": "Analyze the body of a lambda literal (#481)\n\n* Extract block handling from CallBaseNode into BlockNode\n\nThe parsing of block parameters, the block-local scope, and the\ninstallation of the block body lived inside CallBaseNode. Nothing there\ndepends on being a call, and a lambda literal needs exactly the same\nhandling without being a call, so it moves into its own node that a call\nholds as a subnode. Block parameters now go through AST.parse_params and\nmulti-target binding through a shared Node helper, both of which DefNode\nalready used for the same job.\n\nEvery node now answers ret_code_range, so the escape box no longer picks\na code-range method by node class; a body-bearing node points at its\nlast statement, the rest at themselves. A diagnostic on an empty block\ntherefore points at the block instead of the whole call, and a block on\n`super do ... end` no longer falls through to a debug `pp`.\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n* Analyze the body of a lambda literal\n\n`-> {}` was a stub that produced a bare Proc and never looked inside, so\nmethod calls in the body got no diagnostics, classes and methods defined\nthere were not registered, and parameters were untyped. `lambda {}` had\nnone of these gaps because it goes through the block handling of a call.\n\nLambdaNode is a BlockNode: a lambda literal builds its scope, parameters\nand body exactly like a block. It is not modeled as a `lambda` call\nbecause `->` is syntax and must not dispatch to a user-defined `lambda`\nmethod.\n\nWhere a lambda differs from a block is how the body leaves. A block's\n`return` exits the enclosing method and its `break` exits the method\nthat yielded; a lambda's `return` and `break` both exit the lambda, so\nits body gets its own return boxes and all three escapes join the value\nthe caller of #call receives.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* Bind the arguments of a lambda call like a method's\n\nA lambda literal carried a Block, which models what a yielding method\nhands to a block: positionals only. So a lambda whose parameters a block\ncannot express — rest, post, keywords — bound nothing, and the body read\nthose parameters as nil. Its arity was not checked either, and a sole\narray argument was deconstructed over the parameters the way a block\ndeconstructs one, which a lambda does not do.\n\nA lambda is entered like a method, so it now carries the formals a method\ncarries and Proc#call binds against them. The binding itself is the one\na method definition already used: pass_arguments moves off MethodDefBox\nonto FormalArguments, which is what both now hold.\n\nProc#call already received the whole ActualArguments and passed on only\nthe positionals, so the keywords and splat flags were there all along.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* Handle a block parameter list ending in a comma\n\nExtracting the block parameters into BlockNode routed them through\nparse_params, which reads the rest parameter. The previous block-only\ncode read just the requireds and the optionals, so it never met the node\n`{ |a,| }` puts there: Prism::ImplicitRestNode, which has no #name.\n\nA trailing comma is the only way to write a rest without naming it in a\nblock, and it cannot appear in a method definition or a lambda literal,\nwhere it is a syntax error.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-09-23T14:59:59+09:00",
          "tree_id": "7d022aa0539a6421a4c42331bf51f9cac6262007",
          "url": "https://github.com/ruby/typeprof/commit/74f9bd8038caaeb29b9ecf7176998f5008afade1"
        },
        "date": 1790143326020,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.56,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.04,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 19.85,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 80.53,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "92876451f5efa8651fe9c1b24f82fb72db8d2bd3",
          "message": "Fix nested destructuring after a splat in multiple assignment (#482)\n\nMultiWriteNode#install0 collected the targets after the splat by their\nown `ret` instead of the vertex behind their DummyRHSNode. A nested\ntarget (MultiTargetNode) has a nil `ret`, which blew up as the\ndestination of a graph edge in the next reinstall. The same mistake hit\nan index or attribute writer silently: it got the return vertex of its\nown call, so the assigned value never reached it.\n\n    *a, (b, c) = 1, 2, [3, 4]\n    #=> undefined method 'on_type_added' for nil",
          "timestamp": "2026-09-23T15:09:16+09:00",
          "tree_id": "7a5b881b4bbd3e575e9b7ec061eae8923c1c5cc8",
          "url": "https://github.com/ruby/typeprof/commit/92876451f5efa8651fe9c1b24f82fb72db8d2bd3"
        },
        "date": 1790143889624,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.42,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.14,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 20.32,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 86.81,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0d4edb438bfc5412b3bdc4e600938ad1f9f0992e",
          "message": "Support an unless guard in a pattern (#483)\n\nAST.create_pattern_node routed a guard to IfPatternNode only for\n:if_node, so `in pat unless cond` raised \"unknown pattern node type:\nunless_node\". IfPatternNode reads only the predicate and the guarded\npattern, so an unless guard needs no node of its own; only the sanity\ncheck differs, because Prism names the else slot `subsequent` on IfNode\nand `else_clause` on UnlessNode.",
          "timestamp": "2026-09-23T15:15:21+09:00",
          "tree_id": "9bdef8d4f893003ab8c3002cc56739794092f081",
          "url": "https://github.com/ruby/typeprof/commit/0d4edb438bfc5412b3bdc4e600938ad1f9f0992e"
        },
        "date": 1790144258566,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 5.09,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.17,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 19.64,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 88.65,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9f28445a992317df2463a1d8cd51b2b26cbe5d11",
          "message": "Support a lambda pattern (#485)\n\n`in ->(x) { ... }` matches by `===`, but AST.create_pattern_node had no\nbranch for :lambda_node and raised \"unknown pattern node type:\nlambda_node\". Route it through the same install_pattern0 path as the\nother value patterns; CaseMatchNode#install0 discards the pattern's\nreturn value, so returning a proc instead of the subject is harmless.\nThe subject is not passed to the lambda, so its parameter stays untyped\nand the body is not checked against the matched value.",
          "timestamp": "2026-09-23T15:19:45+09:00",
          "tree_id": "66c14075983bb73a0b4aa868b64d90a7afa1c3a7",
          "url": "https://github.com/ruby/typeprof/commit/9f28445a992317df2463a1d8cd51b2b26cbe5d11"
        },
        "date": 1790144492815,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.61,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 2.42,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 16.78,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 68.68,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0b54714c1e7cdfa8a83009716d5361643809e55f",
          "message": "Support BEGIN blocks (#486)\n\n`BEGIN { ... }` raised \"not supported yet: pre_execution_node\" and\naborted the whole run, unlike `END { ... }`, which was already\nsupported. BEGIN now shares its implementation with END but is installed\nbefore the surrounding statements instead of after, so a method or a\nlocal variable it defines reaches the statements that follow.",
          "timestamp": "2026-09-23T15:23:17+09:00",
          "tree_id": "fb02b95150f19fbff6525ffc65bfda8eba78cbf2",
          "url": "https://github.com/ruby/typeprof/commit/0b54714c1e7cdfa8a83009716d5361643809e55f"
        },
        "date": 1790144720324,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.41,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.02,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 19.78,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 77.08,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "84485681841ca476b980ad3c8cb04564aedc527a",
          "message": "Push benchmark results to gh-pages in a single push (#488)\n\nEach store step pushed to gh-pages, so GitHub Pages was deployed twice\nper run and the first deployment was always cancelled.",
          "timestamp": "2026-09-26T11:56:23+09:00",
          "tree_id": "29eb5aa18b217d8356b736fba067d6f6997b1803",
          "url": "https://github.com/ruby/typeprof/commit/84485681841ca476b980ad3c8cb04564aedc527a"
        },
        "date": 1790391514535,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.35,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.09,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 20.93,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 84.76,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d55c0b3efe4898dc66b397d96a126c869aa9c081",
          "message": "Analyze the benchmark projects with the RBS of their gems (#487)\n\nThe projects were analyzed with `--no-collection`, so every library\nthey use was untyped. Installing their gems and the matching RBS makes\nthe numbers reflect the way TypeProf is used on a real project, at the\ncost of a longer analysis.\n\nThe gem versions and the RBS collection are pinned to a fixed date so\nthat runs stay comparable. Bundler's cooldown does the pinning, which\navoids keeping a lockfile per project in this repository.\n\nBoth workflows run the benchmark on the same Ruby, so that the gems\ninstalled for one of them can be restored by the other.",
          "timestamp": "2026-09-26T12:00:54+09:00",
          "tree_id": "b7a9f6239d41dd90d9240ffd756c7a91f49b0e4a",
          "url": "https://github.com/ruby/typeprof/commit/d55c0b3efe4898dc66b397d96a126c869aa9c081"
        },
        "date": 1790392100901,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 5.28,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 4.49,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 103.86,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 181.65,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "22d6b89edcbe5d7b8230e0b372afe41b6ee57719",
          "message": "Report super outside a method instead of crashing (#484)\n\nOnly a method definition sets lenv.forward_args, which a bare `super`\nshares with `...` forwarding, so `define_method(:foo) { |x| super }` ran\na bare `raise` and surfaced as a RuntimeError with no message. Report a\ndiagnostic instead and treat the call as taking no arguments. Ruby's own\nwording differs by context, an implicit argument passing error from\ndefine_method and \"super called outside of method\" at the top level, and\nTypeProf only knows that forward_args is missing, so the message quotes\nneither.",
          "timestamp": "2026-09-26T13:11:47+09:00",
          "tree_id": "0fbb34affb902295a3e3eee0fb2b7350b57b3e53",
          "url": "https://github.com/ruby/typeprof/commit/22d6b89edcbe5d7b8230e0b372afe41b6ee57719"
        },
        "date": 1790396181856,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 5.05,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.96,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 79.01,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 142.96,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3125e3127f413280a423ebdfd1d1f69ea6bc93b7",
          "message": "Skip the subclass method lookup for calls on Object (#489)\n\nTop-level calls like `get` in Rails routes passed their arguments to\nunrelated methods such as Faraday's `get`, and walking every class on\neach call made the analysis of large projects like rubygems.org much\nslower.",
          "timestamp": "2026-09-27T02:31:25+09:00",
          "tree_id": "18b0c8ddc82c4bc5586b626f085859be6b12f65b",
          "url": "https://github.com/ruby/typeprof/commit/3125e3127f413280a423ebdfd1d1f69ea6bc93b7"
        },
        "date": 1790444043789,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.62,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.71,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 28.21,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 73.66,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2e217811de3b060cad1c48b04d74a802d9afa04c",
          "message": "Fix the scope and argument binding of a lambda literal (#490)\n\n* Give an empty block body its own local scope\n\nA block or lambda with an empty body built its DummyNilNode with the\nenclosing LocalEnv, and install0 takes the body's LocalEnv as its own.\nSo `->(x) { }` bound x in the enclosing scope, and an empty lambda took\nthe enclosing method's return and the enclosing block's break as the\nvalue #call returns. An empty block had the same bug before a lambda\nliteral was analyzed at all.\n\n* Pass keywords to a lambda without keyword parameters as a hash\n\nA method with no keyword parameters takes `f(k: 1)` as a trailing\npositional hash, but a lambda call skipped that step and reported\n`->(h) { h }.call(k: 1)` as a wrong number of arguments.\n\n* Bind the block passed to a lambda call\n\nA method call binds the block it is given to its `&b` parameter, but a\nlambda call left that parameter untyped. Proc#call already receives the\nblock, so it is bound the same way.\n\n* Bind a lambda passed with `&` through its formals\n\nA lambda given with `&` to an RBS-declared method was still bound like\na block: its rest and post parameters got nothing and its arity was\nnot checked, while the same lambda called with #call bound fully.\n\n* Analyze the keyword defaults of a block\n\nparse_params builds nodes for keyword defaults, but in a block they\nwere never installed, so a call in `{ |x: helper(1)| }` got no\ndiagnostics. A block still does not bind keywords.\n\n* Add a scenario for the return type of a block passed to super\n\nThe block of `super() { ... }` used to fall through to a debug `pp` in\nwrong_return_type and report nothing.",
          "timestamp": "2026-09-27T02:35:29+09:00",
          "tree_id": "2fe7cfc81351fe1e165c3ce0340f73bfa1c02a29",
          "url": "https://github.com/ruby/typeprof/commit/2e217811de3b060cad1c48b04d74a802d9afa04c"
        },
        "date": 1790444285952,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.43,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.68,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 28.27,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 71.35,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "371f90a1b38c8efad5e843c94981cb9797eaf2d8",
          "message": "Fix wrong arity diagnostics for .new and .[] of a Struct class (#491)\n\n* Dispatch Struct.[] to the initialize of the receiver class\n\nStruct.[] is an alias for Struct.new, but TypeProf generated it from the\nmember list independently of initialize. When a struct overrode\ninitialize, `self.[]` did not follow it: the RBS showed a stale\nsignature and valid calls were reported as wrong number of arguments.\n\n* Make the members optional in the generated Struct initialize\n\nStruct.new(:x, :y).new and Struct.new(:x, :y)[] are valid, but TypeProf\nrequired every member as an argument and reported these calls as wrong\nnumber of arguments. The omitted members are not typed as nil, so the\nreaders keep the types of the given values.",
          "timestamp": "2026-09-27T18:50:40+09:00",
          "tree_id": "ca423ccf36ab459bca68d0bb2006e366abc6c0ab",
          "url": "https://github.com/ruby/typeprof/commit/371f90a1b38c8efad5e843c94981cb9797eaf2d8"
        },
        "date": 1790502792432,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.56,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.67,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 29.09,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 73.15,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "08a852bce80e91c0df883b8f9d675a02fe085921",
          "message": "Fix the arguments and the lookup of super (#492)\n\n* Pass the current values of the parameters in a bare super\n\nA bare `super` passes the current values of the parameters, including\ndefaults and reassignments, but TypeProf forwarded only what the caller\ngave, as `...` does. So `def foo(x = 0) = super` called without\narguments was reported as a wrong number of arguments for the parent.\n\n`...` and anonymous or destructured parameters have no variable the\nmethod can reassign, so they are still forwarded as given. A block or\nlambda parameter can shadow a parameter of the method, so a `super` in\nit still passes the variable of the method.\n\nA named `**rest` that stays empty never ran the box merging the keywords\ninto it, so a keyword default did not reach the parent either. The box\nnow runs once when it is created.\n\n* Resolve super in a block to the enclosing method\n\nA block took the name of the method it was passed to, so\n`[1].map { super }` in `def foo` looked up `map` instead of `foo`. It\nnow takes the name of the enclosing method, as a lambda literal already\ndid.\n\nA block outside any method then has no method name, so its `super` is\nskipped instead of reported as an undefined method with an empty name.\nA block given to define_method or define_singleton_method is the body\nof another method, so it has no method name either, and a bare `super`\nin it is reported as not supported, as Ruby raises for it at runtime.",
          "timestamp": "2026-09-28T12:54:08+09:00",
          "tree_id": "a057a6f7f7ac3c345b3cfab7744b3738bf60f6ed",
          "url": "https://github.com/ruby/typeprof/commit/08a852bce80e91c0df883b8f9d675a02fe085921"
        },
        "date": 1790567810508,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.5,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.58,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 28.14,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 72.27,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "pvcresin0730@gmail.com",
            "name": "pvcresin",
            "username": "pvcresin"
          },
          "committer": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "distinct": true,
          "id": "5f6e05b68cc5fc94df8be16add32492ab7b2c129",
          "message": "Fix local variable inference across retry",
          "timestamp": "2026-09-28T22:12:16+09:00",
          "tree_id": "a3b1ee5e21fabd25c9c6c384f80a862fffef8cf0",
          "url": "https://github.com/ruby/typeprof/commit/5f6e05b68cc5fc94df8be16add32492ab7b2c129"
        },
        "date": 1790601296658,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.84,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.85,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 31.24,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 75.25,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "committer": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "distinct": true,
          "id": "95b7d7a47dfb96832b3077f28a28608a702fc2d5",
          "message": "Fill in omitted type arguments of RBS types\n\nA generic class or interface written without type arguments in RBS\n(e.g., `def gen: () -> Gen` for `Gen[T]`) made an Instance type with no\narguments, and matching it against `Gen[Integer]` passed nil as the\nactual argument, which crashed with \"undefined method 'each_type' for\nnil\". Fill in the missing arguments with their default types or\nuntyped.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-09-28T22:13:44+09:00",
          "tree_id": "9c37aea8c03ffe7117614ebc10deb5477b89595e",
          "url": "https://github.com/ruby/typeprof/commit/95b7d7a47dfb96832b3077f28a28608a702fc2d5"
        },
        "date": 1790601463819,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.68,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.63,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 29.2,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 74.07,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "committer": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "distinct": true,
          "id": "a375a786976e1c7b73d1705fc922f1509da6bdcf",
          "message": "Analyze a pattern guard after the pattern binds its variables\n\nIfPatternNode installed the guard before the guarded pattern, so a\nvariable bound by the pattern was still nil in the guard, and a common\nguard like `in [x] if x.even?` reported \"undefined method: nil#even?\".\nRuby evaluates the guard after the pattern matches, so install the\npattern first.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-09-28T22:22:02+09:00",
          "tree_id": "feabf04aec700eb9a807717614ae689e9f230b8b",
          "url": "https://github.com/ruby/typeprof/commit/a375a786976e1c7b73d1705fc922f1509da6bdcf"
        },
        "date": 1790601881271,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.63,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.68,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 28.24,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 71.25,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "committer": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "distinct": true,
          "id": "ab1bf4b0ab54e6b294408818518326375fc11c6e",
          "message": "Tell super outside a method from super in a define_method block\n\nA bare `super` without enclosing method arguments reported \"implicit\nargument passing of super is not supported here\" wherever it was, and\n`super()` outside a method reported nothing. Ruby raises \"super called\noutside of method\" at the top level, in a class body and in a block\nthere, and rejects only the bare `super` in a define_method block.\n\nCRef now records whether it is inside a method body, which a\ndefine_method block is although its method name is unknown, so the two\ncases are reported with Ruby's wording.\n\nThis also lets a define_method block keep the enclosing method's\nforward_args, which it had dropped to reject a bare `super`, so `...`\nin the block no longer reports the super diagnostic:\n\n    def self.m(...)\n      define_method(:x) { pr(...) }\n    end\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-09-28T22:25:55+09:00",
          "tree_id": "059145c3a327b087cce54af189869295dcd342fc",
          "url": "https://github.com/ruby/typeprof/commit/ab1bf4b0ab54e6b294408818518326375fc11c6e"
        },
        "date": 1790602129228,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.65,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.72,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 28.87,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 73.41,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "committer": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "distinct": true,
          "id": "f3b635ad1e8fc7c312f21e90a493930095cba1c9",
          "message": "Re-run the calls of Struct.[] when its builtin is set or removed\n\nStruct.[] is a builtin set on the method entity rather than a method\ndefinition, and assigning a builtin does not notify the calls that\ndepend on the entity. After editing `Pt = Struct.new(:x, :y)` into\n`Pt = Data.define(:x, :y)`, `Pt[1, 2]` still used the removed builtin\nand reported \"wrong number of arguments (2 for 0)\" instead of an\nundefined method.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-09-28T22:26:03+09:00",
          "tree_id": "5a1bb51d8866d9a616819ec3d081043fb3e47747",
          "url": "https://github.com/ruby/typeprof/commit/f3b635ad1e8fc7c312f21e90a493930095cba1c9"
        },
        "date": 1790602292161,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.56,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.74,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 29.3,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 73.32,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "committer": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "distinct": true,
          "id": "e40572f31ca148c0695bf3b4af73b1561407f670",
          "message": "Do not forward the optional parameters before `...`\n\n`...` forwards only the arguments it takes, but it also forwarded the\noptional parameters before it, a leftover from when a bare `super`\nshared this code (#492 gave it its own). So in\n\n    def foo(a = 1, ...) = bar(...)\n    foo(:sym, \"str\")\n\nbar received :sym as well as \"str\". A parameter cannot follow `...`, so\nthe loop over the post parameters goes away with it.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-09-28T22:29:05+09:00",
          "tree_id": "1c50f4d71ddc8e78455ef2e4c9333dd989b8e84f",
          "url": "https://github.com/ruby/typeprof/commit/e40572f31ca148c0695bf3b4af73b1561407f670"
        },
        "date": 1790602450410,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.8,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.83,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 29.97,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 72.81,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "committer": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "distinct": true,
          "id": "d8373fc0b5e72b18679a6d00ea8dc0a1434443fc",
          "message": "Pass the subject to a lambda pattern\n\n`in ->(x) { ... }` matches by calling the lambda with `===`, but the\nlambda pattern was installed as a plain expression, so its parameter\nstayed untyped and nothing in the body was checked against the matched\nvalue. Call `===` on it with the subject, which binds the parameters now\nthat a lambda call binds like a method's.\n\nA wrong arity is reported, as Ruby raises ArgumentError for it. The\ndiagnostic reads mid_code_range from the node, which LambdaNode now\nanswers with nil so that it points at the whole lambda.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-09-29T02:01:14+09:00",
          "tree_id": "1f88615cf458545ab3a6ccee8ab1a58de1b784c0",
          "url": "https://github.com/ruby/typeprof/commit/d8373fc0b5e72b18679a6d00ea8dc0a1434443fc"
        },
        "date": 1790615064580,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 5.66,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 4.41,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 35.68,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 90.26,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "distinct": true,
          "id": "e0078c17d89d1d50a13f716b9c83d9603b170f0b",
          "message": "Suppress warnings regarding Encoding.default_external\n\nCo-authored-by: Yusuke Endoh <mame@ruby-lang.org>",
          "timestamp": "2026-09-29T02:03:41+09:00",
          "tree_id": "6118aba2f2b0d13edc990443b76ecee05d4b3c4e",
          "url": "https://github.com/ruby/typeprof/commit/e0078c17d89d1d50a13f716b9c83d9603b170f0b"
        },
        "date": 1790615224524,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.84,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.88,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 29.92,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 73.72,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8cd8c126c3eb3f1a9a0730f64ad7619a2153eb42",
          "message": "Bump version to v0.33.2 (#500)",
          "timestamp": "2026-09-29T10:10:19+09:00",
          "tree_id": "f441ae0fe484c0f54629154b6ac1c7dd13c23210",
          "url": "https://github.com/ruby/typeprof/commit/8cd8c126c3eb3f1a9a0730f64ad7619a2153eb42"
        },
        "date": 1790644385956,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 5.05,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.97,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 29.9,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 77.55,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "pvcresin0730@gmail.com",
            "name": "pvcresin",
            "username": "pvcresin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3471536494117219114c20814549f7665302b3e1",
          "message": "Scope break values to loop bodies (#501)",
          "timestamp": "2026-10-31T14:11:34+09:00",
          "tree_id": "962b5b54fd0edc9903422c7dcd258eb876f1d86d",
          "url": "https://github.com/ruby/typeprof/commit/3471536494117219114c20814549f7665302b3e1"
        },
        "date": 1793423740742,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.53,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.58,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 27.7,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 69.47,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "pvcresin0730@gmail.com",
            "name": "pvcresin",
            "username": "pvcresin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "43c5d876bff135572527074a9d440470442dfee1",
          "message": "Show a tuple as an Array when elements are pushed to it (#502)\n\n`result = []; arr.each {|x| result << x }; result` was shown as `[]`\nbecause the pushed types only went to the unified element of the tuple.\nShow it as `Array[...]` when the unified element has a type that comes\nfrom none of the tuple elements.",
          "timestamp": "2026-11-30T13:32:30+09:00",
          "tree_id": "60da37ce2de05cf7b008da4dcb314eb11314aeda",
          "url": "https://github.com/ruby/typeprof/commit/43c5d876bff135572527074a9d440470442dfee1"
        },
        "date": 1796013391051,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.98,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.12,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 24.61,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 62.83,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "pvcresin0730@gmail.com",
            "name": "pvcresin",
            "username": "pvcresin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "49ead50167bbe15f2fbda393f897c9e45da53f43",
          "message": "Support global variable aliases (#503)\n\n`alias $new $old` was ignored, so `$new` was always untyped. Connect\nthe two global variables in both directions so that they share types.",
          "timestamp": "2026-11-30T15:23:47+09:00",
          "tree_id": "b6076443d7f505ec9257e4fb9a899296a5449fd3",
          "url": "https://github.com/ruby/typeprof/commit/49ead50167bbe15f2fbda393f897c9e45da53f43"
        },
        "date": 1796019940345,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.07,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 2.59,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 19.9,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 52.17,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "pvcresin0730@gmail.com",
            "name": "pvcresin",
            "username": "pvcresin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "86fc2b79915d37be829e05e6e1fdfd37208f09b5",
          "message": "Move resolved known issues to regular scenarios (#504)\n\nThese scenarios already pass.",
          "timestamp": "2026-11-30T23:28:11+09:00",
          "tree_id": "61664acbc1f4c502fb0f43c9c9a299d9811196d1",
          "url": "https://github.com/ruby/typeprof/commit/86fc2b79915d37be829e05e6e1fdfd37208f09b5"
        },
        "date": 1796049033315,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.29,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.18,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 25.51,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 64.35,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "pvcresin0730@gmail.com",
            "name": "pvcresin",
            "username": "pvcresin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9e149e7fa09e101bc51464f2a9b2699b6b235efc",
          "message": "Add more known issue scenarios (#505)",
          "timestamp": "2026-12-06T10:34:40+09:00",
          "tree_id": "c600d218ab819b7e28ef6e8d2d57440dceed4314",
          "url": "https://github.com/ruby/typeprof/commit/9e149e7fa09e101bc51464f2a9b2699b6b235efc"
        },
        "date": 1796521039169,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.84,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.74,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 29.66,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 76.41,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "150266136+nbifrye@users.noreply.github.com",
            "name": "nbifrye",
            "username": "nbifrye"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cec8b8dcca3bdedf073b21d5219fc22ca7674054",
          "message": "Support absolute constant paths like class ::Foo (#507)",
          "timestamp": "2026-12-06T10:59:16+09:00",
          "tree_id": "1f9dd6e357c9306097f621d4dbbc4a58b6e432d3",
          "url": "https://github.com/ruby/typeprof/commit/cec8b8dcca3bdedf073b21d5219fc22ca7674054"
        },
        "date": 1796522486321,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.85,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.09,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 22.95,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 60.64,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "150266136+nbifrye@users.noreply.github.com",
            "name": "nbifrye",
            "username": "nbifrye"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "36c342851c6741719aa6fb089a08eea05e129a0b",
          "message": "Fix remaining cases of absolute constant paths (#508)\n\n* Show nested declarations relative to singleton classes and Struct.new\n\n* Resolve the superclass of class ::Foo < Foo in the lexical scope\n\n* Remove the resolved known issue scenario for absolute constant paths",
          "timestamp": "2026-12-09T00:11:12+09:00",
          "tree_id": "2a56fab289373be92ccab28185dd44e5a7f77d97",
          "url": "https://github.com/ruby/typeprof/commit/36c342851c6741719aa6fb089a08eea05e129a0b"
        },
        "date": 1796742813190,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.97,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.37,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 24.61,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 65.35,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "150266136+nbifrye@users.noreply.github.com",
            "name": "nbifrye",
            "username": "nbifrye"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2ed68d07910420e82fd33881872f0f8c8bf1d88a",
          "message": "Support attr as an alias of attr_reader (#510)\n\nTreat `attr :name` the same as `attr_reader :name`, and move the\ncorresponding known issue scenario to the regular scenarios.",
          "timestamp": "2026-12-10T20:05:57+09:00",
          "tree_id": "9809b2391c03b94bde9559494469a4bad757c529",
          "url": "https://github.com/ruby/typeprof/commit/2ed68d07910420e82fd33881872f0f8c8bf1d88a"
        },
        "date": 1796900921762,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.77,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 4.08,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 29.58,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 74.48,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "150266136+nbifrye@users.noreply.github.com",
            "name": "nbifrye",
            "username": "nbifrye"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "da93e948c7643edce3be78c529e0395fbc0d3cab",
          "message": "Quote record keys that are not valid identifiers (#512)\n\nShow record fields with the `key => type` form unless the key is a\nsymbol that can be written as `key:`, as RBS does. This also keeps\nstring keys such as `\"name\"` from being shown as symbol keys. Move\nthe corresponding known issue scenarios to the regular scenarios.",
          "timestamp": "2026-12-12T11:26:05+09:00",
          "tree_id": "cd602def16c7a35dcd8371fb0ef72dadfbfdadde",
          "url": "https://github.com/ruby/typeprof/commit/da93e948c7643edce3be78c529e0395fbc0d3cab"
        },
        "date": 1797042497632,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.68,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 2.87,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 22.71,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 59.7,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dcb7e5d57402842118243a452f3039abadd9cb15",
          "message": "Add a CI check that incremental updates match a fresh analysis (#513)\n\nBugs that make an incremental update differ from a fresh analysis have\nbeen found only after they were merged, such as the one fixed in f3b635ad.\n\nThe existing ones are listed so that only new ones fail. A fixed one\nmust also be removed, so that it cannot come back unnoticed. This needs\nthe check to give the same result for the same code every time.",
          "timestamp": "2026-12-12T19:34:35+09:00",
          "tree_id": "9514a3fc98ae9ea9b1eb09ca97e37223a6972c0f",
          "url": "https://github.com/ruby/typeprof/commit/dcb7e5d57402842118243a452f3039abadd9cb15"
        },
        "date": 1797071831144,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.52,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.56,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 27.62,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 73.14,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "150266136+nbifrye@users.noreply.github.com",
            "name": "nbifrye",
            "username": "nbifrye"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c9f0c23ce5977786c8caf6e5e6de9d0b75a82a27",
          "message": "Use the right-hand side as the value of attribute assignments (#514)\n\nIn Ruby, `recv.foo = v`, `recv[k] = v` and their compound forms such as\n`recv.foo += v` evaluate to the assigned value, or to the current value\nwhen `||=` or `&&=` short-circuits, whatever `foo=` or `[]=` returns.\nUse the type of the last argument as the type of such calls, adding nil\nwhen the receiver of `recv&.foo = v` may be nil, and move the\ncorresponding known issue scenario to the regular scenarios.",
          "timestamp": "2026-12-19T17:41:00+09:00",
          "tree_id": "218004c89d09ef91af3dd3bdb368109ad4b672a5",
          "url": "https://github.com/ruby/typeprof/commit/c9f0c23ce5977786c8caf6e5e6de9d0b75a82a27"
        },
        "date": 1797669811630,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.61,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.6,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 27.76,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 69.4,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "150266136+nbifrye@users.noreply.github.com",
            "name": "nbifrye",
            "username": "nbifrye"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f58e6142e6e31bb54de10eac46cd583e52310b34",
          "message": "Quote method names that are not valid in RBS (#516)\n\nShow method names in backquotes unless RBS can parse them as they are,\nin the same way as RBS::Writer. This fixes the writer methods of\nStruct members such as `bar?`, which were shown as `def bar?=: ...`.\nMove the corresponding known issue scenario to the regular scenarios,\nand add a scenario that checks that a non-ASCII method name is quoted\nlike RBS::Writer does while operator method names are not.",
          "timestamp": "2026-12-20T11:51:03+09:00",
          "tree_id": "9694a02b41e139fc1a862210ea2007c19076627d",
          "url": "https://github.com/ruby/typeprof/commit/f58e6142e6e31bb54de10eac46cd583e52310b34"
        },
        "date": 1797735226082,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.76,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.87,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 28.74,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 75.43,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "731f359f84566bea57346bb8522524d7df6ac0fd",
          "message": "Add a link to the benchmark results in README (#511)\n\nThe benchmark results are published on GitHub Pages, but nothing in the\nrepository pointed to them, so contributors had no way to find them.",
          "timestamp": "2026-12-20T11:52:07+09:00",
          "tree_id": "aef255748b8ff925b06e83207982a612e3b782d5",
          "url": "https://github.com/ruby/typeprof/commit/731f359f84566bea57346bb8522524d7df6ac0fd"
        },
        "date": 1797735382561,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.58,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.59,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 27.92,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 71.88,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "andypandy0527@berkeley.edu",
            "name": "Andy Zhang",
            "username": "ChinesePrince07"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a1ca7dd42cc1d0285d1f75a01556d704e487c75e",
          "message": "Reject RBS overloads with missing required keywords (#515)\n\n* Reject RBS overloads with missing required keywords\n\nCo-authored-by: OpenAI Codex (GPT-6) <noreply@openai.com>\n\n* Match forwarded keyword alternatives separately and keep dynamic rest keys\n\nCo-authored-by: OpenAI Codex (GPT-6) <noreply@openai.com>\n\n---------\n\nCo-authored-by: OpenAI Codex (GPT-6) <noreply@openai.com>",
          "timestamp": "2026-12-20T16:49:37+09:00",
          "tree_id": "178c21dcd0a2e98f518d08d8eef0d42df5100618",
          "url": "https://github.com/ruby/typeprof/commit/a1ca7dd42cc1d0285d1f75a01556d704e487c75e"
        },
        "date": 1797753124926,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.12,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.21,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 25.23,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 66.57,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "304d0da896c041be292a2fb43d2eea5f5d0117df",
          "message": "Report forwarded keywords that match no RBS overload (#517)\n\nForwarding with `...` merges the keywords of several calls into one\nvertex. An overload matches when any of them is accepted, so a call\nwith a wrong keyword type was no longer reported when another call\nmatched.\n\nTrack which keyword alternatives each matching overload accepts, and\nreport a diagnostic when some alternative is accepted by none. If the\npreferred overload group leaves an alternative unmatched, also try the\nrest-positional group.",
          "timestamp": "2026-12-20T17:16:13+09:00",
          "tree_id": "9bc700051d46f08846af623478ab779f1145a3ba",
          "url": "https://github.com/ruby/typeprof/commit/304d0da896c041be292a2fb43d2eea5f5d0117df"
        },
        "date": 1797754706156,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.79,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 2.84,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 23.19,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 56.74,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6b4d60c7cd3a69343ce34a3361042b1cd847d466",
          "message": "Fix crash on `&nil` parameters (#518)\n\n* Update Prism to 2.3.0 in Gemfile.lock\n\nPrism 1.9.0 cannot parse the syntax added in Ruby 4.1, so CI could not\ntest it.\n\nPrism 2.0 or later parses with the syntax of the running Ruby by default.\nOn Ruby 3.3, `it` is therefore a method call, and the scenarios that use\nit as a block parameter fail.\n\n* Fix crash on `&nil` parameters\n\nRuby 4.1 allows `def foo(&nil)` to declare that a method accepts no block.\nTypeProf raised a NoMethodError on it, because the node that Prism returns\nfor `&nil` has no name.",
          "timestamp": "2026-12-22T18:41:53+09:00",
          "tree_id": "edfb801a0c022e5cd720228bb953bc4121531460",
          "url": "https://github.com/ruby/typeprof/commit/6b4d60c7cd3a69343ce34a3361042b1cd847d466"
        },
        "date": 1797932673268,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.75,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 4.01,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 29.62,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 74.23,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a9903f2abe29055627440a7a30970e8639a964d4",
          "message": "Run known-issue scenarios with their current behavior (#509)\n\nKnown-issue scenarios were excluded from the tests, so nobody noticed\nwhen one of them got fixed. Running them showed that each one stopped\nat its first failing check, so the current behavior of the later checks\nwas unknown, and two of them crashed.\n\n`## expected` holds the expected output, and the check directive after\nit holds the current output. `## raises` records the exception of a\nscenario that crashes. The test fails when the output matches\n`## expected` or the exception is no longer raised, so that a fixed\nissue is moved out of scenario/known-issues.",
          "timestamp": "2026-12-22T19:30:47+09:00",
          "tree_id": "ed806c08b1caa3c9545ec003aeee5a991cc546a7",
          "url": "https://github.com/ruby/typeprof/commit/a9903f2abe29055627440a7a30970e8639a964d4"
        },
        "date": 1797935565343,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.36,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 2.59,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 19.3,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 50.04,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "398d0a9802f0dda33e45ed1aa08c25fb606def87",
          "message": "Automate creating the release pull request (#520)\n\nEvery release meant pushing the branch and copying the generated\nrelease notes into the pull request by hand.",
          "timestamp": "2026-12-22T20:32:42+09:00",
          "tree_id": "39378932684426bab39d0a7c701d144a3279c60d",
          "url": "https://github.com/ruby/typeprof/commit/398d0a9802f0dda33e45ed1aa08c25fb606def87"
        },
        "date": 1797939287420,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.65,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 2.95,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 20.83,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 53.03,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "committer": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "distinct": true,
          "id": "59203364aafc44741230b79b07ec2d97e45bef1d",
          "message": "Add a known issue scenario for an untyped hash splatted as keywords\n\nWhen an untyped hash is splatted after a named keyword, the type of the\nnamed keyword leaks into the values of the splatted hash. An RBS method\nthat requires another keyword then reports \"wrong type of arguments\".",
          "timestamp": "2026-12-23T22:03:57+09:00",
          "tree_id": "03ca30ee0254a2c9753aaf32daab338989e0beeb",
          "url": "https://github.com/ruby/typeprof/commit/59203364aafc44741230b79b07ec2d97e45bef1d"
        },
        "date": 1798031169222,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.84,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.21,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 23.46,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 58.78,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "distinct": true,
          "id": "1a106f8a84ebfc61a5b214b66bb9b8f91177a3b7",
          "message": "Bump version to v0.33.3",
          "timestamp": "2026-12-23T22:12:54+09:00",
          "tree_id": "e54e17854847892ace3de51b56883f3bb0b5d364",
          "url": "https://github.com/ruby/typeprof/commit/1a106f8a84ebfc61a5b214b66bb9b8f91177a3b7"
        },
        "date": 1798031693070,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.36,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 2.91,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 21.63,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 52.94,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "agarwalvikash209@gmail.com",
            "name": "Vikash Agarwal",
            "username": "vikashagarwal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e5082b8c2fc3309c38971d179f439a739cfb37bc",
          "message": "Do not show placeholder names of anonymous parameters (#523)\n\nWith --show-parameter-names, the parameters `*`, `**` and `...` were shown\nwith the placeholder that TypeProf uses for them internally, such as\n`*untyped *anonymous_rest`, which is not valid RBS. Show only their type.\n\nCo-authored-by: Vikash Agarwal <10206098+vikashagarwal@users.noreply.github.com>",
          "timestamp": "2026-12-26T16:19:56+09:00",
          "tree_id": "952f57340edfa6eb6b1fd195bf3c56886e525bd8",
          "url": "https://github.com/ruby/typeprof/commit/e5082b8c2fc3309c38971d179f439a739cfb37bc"
        },
        "date": 1798269735705,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.8,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 2.96,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 23.54,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 60.68,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "43022735356595029e1b2cd25312583a62e63364",
          "message": "Remove methods of deleted RBS `attr_accessor` (#525)\n\nDeleting `attr_accessor` from an RBS file did not remove its methods, so\ncalls to them were not reported. Each edit of the file also added them\nagain, which duplicated diagnostics.\n\n`install0` alone does not commit the changes of a node, so there was\nnothing to roll back.",
          "timestamp": "2026-12-26T17:45:24+09:00",
          "tree_id": "9dbae0f93aaf7c1260d1a42829c75f6a06d6dc70",
          "url": "https://github.com/ruby/typeprof/commit/43022735356595029e1b2cd25312583a62e63364"
        },
        "date": 1798274857826,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.05,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.14,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 23.89,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 58.03,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "79bdef326b2b3c977485a13c2db7b060584c38d5",
          "message": "Detect removed trailing elements in AST diff (#526)\n\nAfter editing `[1, \"str\"]` to `[1]` in a method, the type was still\n`[Integer, String]`. Hash literals and the exception list of `rescue`\nhad the same problem.\n\n`zip` ignores the extra elements of its argument, so the method looked\nunchanged and its old result was reused.",
          "timestamp": "2026-12-26T18:13:05+09:00",
          "tree_id": "83cbd6d53836e10cb84600a8caeade7e0f13cc7a",
          "url": "https://github.com/ruby/typeprof/commit/79bdef326b2b3c977485a13c2db7b060584c38d5"
        },
        "date": 1798276517319,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.92,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 23.63,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 60.56,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bc731791382f46205e19c9e7363a5476c20aa54a",
          "message": "Report errors in `&:sym` calls after an edit (#527)\n\nIf `apply_to` yields its argument, editing `apply_to(\"1\", &:to_i)` to\n`apply_to(:sym, &:to_i)` did not report the undefined method.\n\nAs `apply_to` itself did not change, its boxes were moved to the new AST\nnode. The boxes of symbol procs are not in the ChangeSet and were left\nbehind, so the error was added to the old node.",
          "timestamp": "2026-12-26T18:25:13+09:00",
          "tree_id": "e3d5812a261cc84bf1f2886f83bea0cd0dcd814c",
          "url": "https://github.com/ruby/typeprof/commit/bc731791382f46205e19c9e7363a5476c20aa54a"
        },
        "date": 1798277251563,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.88,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.17,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 23.61,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 60.38,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "078365ee0240a70c714160825a06f93c09d7ddd9",
          "message": "Re-run calls when a splatted argument changes (#529)\n\nThe result of `take(*ary)` became `untyped` when `ary` was edited, or\nwhen the method that returns `ary` was defined after the call.\n\nThe call depended on the types of the elements, but not on the array\nthat has them.",
          "timestamp": "2026-12-26T18:55:29+09:00",
          "tree_id": "60d2636eb0985be4e2bee3852b69218d75f40b03",
          "url": "https://github.com/ruby/typeprof/commit/078365ee0240a70c714160825a06f93c09d7ddd9"
        },
        "date": 1798279087218,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.77,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.69,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 27.37,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 71.16,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "db409f7e212ea13ce1f4c0c44da5e37d1db7f6ec",
          "message": "Fix crash on too many type arguments (#528)\n\nAn RBS type such as `Foo[Integer]` raised a NoMethodError if `Foo` has\nno type parameters. Report it as a type mismatch, in the same way as a\ntype with an unknown class name.\n\nThe known issue scenario expected the output to be `Foo[Integer]`, but\nthat is not valid RBS.",
          "timestamp": "2026-12-26T18:57:36+09:00",
          "tree_id": "ce3f7c39b50b0f803ec8700ab92c6e2914ef6050",
          "url": "https://github.com/ruby/typeprof/commit/db409f7e212ea13ce1f4c0c44da5e37d1db7f6ec"
        },
        "date": 1798279221447,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.02,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.27,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 24.09,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 61.71,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "agarwalvikash209@gmail.com",
            "name": "Vikash Agarwal",
            "username": "vikashagarwal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5b0b841afe2a81f52726b4bfbdac73396edfa842",
          "message": "Fix crash on `yield` in the default value of a parameter (#530)\n\nThe default values were installed before the block of the method, so\n`def foo(x = yield)` raised \"*given_block\" and the file was skipped.\n\nCo-authored-by: Vikash Agarwal <10206098+vikashagarwal@users.noreply.github.com>",
          "timestamp": "2026-12-29T16:32:35+09:00",
          "tree_id": "389aad1d33170cc8c1a467ab325b4dcc7ed4d80d",
          "url": "https://github.com/ruby/typeprof/commit/5b0b841afe2a81f52726b4bfbdac73396edfa842"
        },
        "date": 1798529736891,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 5.46,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 4.01,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 32.66,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 79.44,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bffeef2702561df5f6da700001797a62b725f316",
          "message": "Run the benchmark on Ruby 4.0 in pull requests (#532)\n\nThe benchmark fails in pull requests since CI started to use Ruby 4.1.\nIt analyzes rubygems.org with its gems as of 2026-09-01, and datadog,\none of them, did not support Ruby 4.1 at that time.\n\nRuby 4.0 is the version the benchmark workflow uses on master.",
          "timestamp": "2026-12-30T14:34:05+09:00",
          "tree_id": "9fe63f108d625c6c2055d81d28c000efb2a035b3",
          "url": "https://github.com/ruby/typeprof/commit/bffeef2702561df5f6da700001797a62b725f316"
        },
        "date": 1798609005144,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 5,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.93,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 29.84,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 74.17,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "29a10545f5d7b52d0def688ca6e0d48ebe00c258",
          "message": "Fix crash on a superclass of a non-static class (#531)\n\n`class x::Foo < Bar` raised a NoMethodError because `Bar` was installed\nwithout being defined. Define the superclass even if the class path is not\nstatic, so that errors in the superclass expression are still reported.",
          "timestamp": "2026-12-30T14:37:43+09:00",
          "tree_id": "f5448570e4f1bfb9ff55923ad2c5299293393ef9",
          "url": "https://github.com/ruby/typeprof/commit/29a10545f5d7b52d0def688ca6e0d48ebe00c258"
        },
        "date": 1798609216472,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.91,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.64,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 28.5,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 70.48,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "79757ebe77aa86dcbd5e83f6add06d400ceef0f9",
          "message": "Fix infinite loop on a generic method with a wrong return type (#533)\n\nThe analysis never finished if a method declared as `[T] (T) -> Integer`\nreturned its argument.\n\nEach run of the method's box created a new vertex for `T`, and thus a new\ntype for the argument. The return value then changed as well, which re-ran\nthe box. Create the vertex only once for each type parameter.",
          "timestamp": "2026-12-30T15:18:31+09:00",
          "tree_id": "4345ccd45c97f287d8a68cdb2f0e711a5944a245",
          "url": "https://github.com/ruby/typeprof/commit/79757ebe77aa86dcbd5e83f6add06d400ceef0f9"
        },
        "date": 1798611668237,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 5,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 4.01,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 28.71,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 73.96,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0ec22229a3ddca9b4ffaa42500a87348bc7d7049",
          "message": "Close `class Object` before a top-level module (#534)\n\nWhen a module followed a top-level method, its `module` line was printed\nbefore the `end` of `class Object`. The module was declared as\n`Object::M` instead of `M`, so references to `M::Foo` made the RBS\ninvalid.\n\nClose `class Object` first, as is already done for classes.",
          "timestamp": "2026-12-30T16:04:58+09:00",
          "tree_id": "d3c82b652b53378d0c19ae32ae59c0482832a917",
          "url": "https://github.com/ruby/typeprof/commit/0ec22229a3ddca9b4ffaa42500a87348bc7d7049"
        },
        "date": 1798614453552,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.63,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.81,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 27.57,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 73.94,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f1e1d9cee06a9fc2a898c0e9e3d833042b00265a",
          "message": "Close `class Object` before a top-level constant (#535)\n\nWhen a constant followed a top-level method, it was printed before the\n`end` of `class Object`. The constant was declared as `Object::X`\ninstead of `X`.\n\nClose `class Object` first, as is already done for classes and modules.",
          "timestamp": "2026-12-30T16:25:29+09:00",
          "tree_id": "a7b80b0bba86240889f6610679ff0bd579eeaebd",
          "url": "https://github.com/ruby/typeprof/commit/f1e1d9cee06a9fc2a898c0e9e3d833042b00265a"
        },
        "date": 1798615661533,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.78,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.05,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 23.29,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 60.49,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6ebe18c332cfbb920d2f71c2c643a7af0dc5350f",
          "message": "Print `**untyped` when no extra keywords are passed (#536)\n\nWhen `def foo(k:, **o)` was only called as `foo(k: 1)`, its signature was\nprinted as `(k: Integer, **) -> Integer`. RBS requires a type after `**`,\nso the whole output could not be parsed.\n\nThe type of `o` is an empty record in this case, and it has no value types\nto print. Use `untyped`, which is already printed when `foo` is not called.",
          "timestamp": "2026-12-30T16:52:18+09:00",
          "tree_id": "dcf4452e6a66e18179ab6f6ecbc4abda0a388ab8",
          "url": "https://github.com/ruby/typeprof/commit/6ebe18c332cfbb920d2f71c2c643a7af0dc5350f"
        },
        "date": 1798617280208,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.1,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.17,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 25.2,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 64.56,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "277921288a0e383463d17a20a7ab9ff02bf372c2",
          "message": "Output `module` for `class << Mod` of a module (#538)\n\n`class << M` outside of `module M` was printed as `class M`, even if `M` is\na module. This conflicted with the declaration of `module M` and made the\nRBS invalid.\n\nPrint `module M` if `M` is defined or declared as a module. A module cannot\nbe identified by the lack of a superclass, because a class whose superclass\nis unknown does not have one either.",
          "timestamp": "2026-12-30T17:33:47+09:00",
          "tree_id": "6d14389050dfb06741a6b53ec1a1544a9baa22cb",
          "url": "https://github.com/ruby/typeprof/commit/277921288a0e383463d17a20a7ab9ff02bf372c2"
        },
        "date": 1798619768043,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.81,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.04,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 23.33,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 59.53,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5886ada4d436bcf6b8bdbdd69a95b58fcd8cf369",
          "message": "Do not output a constant with the same name as a class (#537)\n\nWhen a constant had the same name as a class, both were printed:\n\n    Reader: (singleton(File) | singleton(Reader))\n    class Reader\n    end\n\nRBS cannot declare the same name twice, so this was a\nDuplicatedDeclarationError. Print only the class, because printing only\nthe constant would lose its methods.\n\nOnly classes and modules defined in Ruby are checked. A class declared\nonly in RBS is not printed, so its constant is still needed.\n\nThe scenario for absolute constant paths expected the invalid output.",
          "timestamp": "2026-12-30T18:06:01+09:00",
          "tree_id": "643a0e5f61ed8458504a669150c34d33dcbad6e9",
          "url": "https://github.com/ruby/typeprof/commit/5886ada4d436bcf6b8bdbdd69a95b58fcd8cf369"
        },
        "date": 1798621706020,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.95,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.05,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 23.94,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 60.67,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "212f24c0fc2d2ecd44e2156723be11edcadf1664",
          "message": "Fix infinite loop on a record type in RBS (#539)\n\nThe analysis never finished if a method declared as\n`({ a: Integer }) -> { a: Integer }` returned its argument. It also\nhappened without any user-written RBS, because NilClass#to_h is declared\nas `() -> {}`:\n\n    def options(node)\n      return unless node\n      node.options || options(node.parent).to_h\n    end\n\nEach run of a box created a new vertex for the keys of the record, and\nthus a new type for the same record. When the record flowed back into the\nbox, it re-ran the box forever. Share one vertex for the keys, like\nGlobalEnv#untyped_arg.",
          "timestamp": "2026-12-30T18:32:25+09:00",
          "tree_id": "3c9bc528f235707da4494a46591ef874cebb2fa6",
          "url": "https://github.com/ruby/typeprof/commit/212f24c0fc2d2ecd44e2156723be11edcadf1664"
        },
        "date": 1798623286879,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.99,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.09,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 24.12,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 61.25,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "58b10160b99fa6e20b6ee58702bcb7d008061b92",
          "message": "Fix infinite loop on a recursive call in a `send` block (#540)\n\nThe analysis of the following code never finished.\n\n    def foo(x)\n      x.__send__(:each) {|y| foo(y) }\n    end\n    foo([1])\n\nThe box for `__send__` creates another box for the `each` call. It was\ndestroyed and created again each time the `__send__` box ran.\n\nBecause the block passes `y` to `foo`, destroying the `each` box removed\nthe type of `y` from `x`, and the new box added it again. `x` is the\nreceiver of `__send__`, so each change re-ran the `__send__` box.\n\nReuse the `each` box while the receiver type, the method name and the\narguments are the same.",
          "timestamp": "2026-12-30T18:45:45+09:00",
          "tree_id": "937a325afc953d8bb871fc365f32ec1c49f5f8b3",
          "url": "https://github.com/ruby/typeprof/commit/58b10160b99fa6e20b6ee58702bcb7d008061b92"
        },
        "date": 1798624063089,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.03,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 2.35,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 19.38,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 50.02,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a4609a7ea15d3be94ebca5b2db342da0dd06ac1b",
          "message": "Output type parameters of a reopened generic class (#541)\n\nWhen Ruby code reopened a class that has type parameters in RBS, the class\nwas printed without them:\n\n    class Array\n      def second: -> untyped\n    end\n\nRBS requires every declaration of a class to have the same type parameters.\nThe core RBS declares `class Array[unchecked out E]`, so `rbs validate`\nfailed with GenericParameterMismatchError.\n\nPrint the type parameters as written in the RBS declaration.",
          "timestamp": "2026-12-30T19:05:30+09:00",
          "tree_id": "3d34142f2fb34a895259805ac074cae45e2eb068",
          "url": "https://github.com/ruby/typeprof/commit/a4609a7ea15d3be94ebca5b2db342da0dd06ac1b"
        },
        "date": 1798625284301,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.79,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.86,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 28.69,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 71.48,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "590961b065bc1dec2f859d2f851d8c6afa5cdf5c",
          "message": "Treat `include` in `class << self` as `extend` (#542)\n\n`include Helpers` in `class << self` was recorded as an include of the\nclass itself, and it was also printed as `include Helpers`. The methods of\n`Helpers` were not found in singleton methods:\n\n    class Foo\n      class << self\n        include Helpers\n        def bar = helper # undefined method: singleton(Foo)#helper\n      end\n    end\n\nIt adds the methods to the singleton class, so it is equivalent to\n`extend Helpers` in the class.",
          "timestamp": "2026-12-30T19:19:00+09:00",
          "tree_id": "a67b5b6498310946fbb9eca821bfd36082b69946",
          "url": "https://github.com/ruby/typeprof/commit/590961b065bc1dec2f859d2f851d8c6afa5cdf5c"
        },
        "date": 1798626083103,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.87,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 23.53,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 62.11,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a3dae40c1a139a2d499545afcb12dc72428f68ed",
          "message": "Define methods for `private attr_reader :foo` (#543)\n\n`private attr_reader :foo` did not define `foo`, so calling it was\nreported as an undefined method. `attr_reader` was handled only when it\nwas written directly in a class body, not as an argument. Handle it in\nthe arguments of `private`, `public` and `protected` too.\n\nWith this change, `private attr_accessor` without arguments would crash\nthe language server while typing, as `attr_accessor` alone already did.\nCheck the arguments of `attr_writer` and `attr_accessor`, in the same\nway as `attr_reader`.",
          "timestamp": "2026-12-30T19:32:42+09:00",
          "tree_id": "cb7d737bebb189802b3a90efa4980a4cf648d15c",
          "url": "https://github.com/ruby/typeprof/commit/a3dae40c1a139a2d499545afcb12dc72428f68ed"
        },
        "date": 1798626898243,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.87,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 2.98,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 23.08,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 59.02,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "858611d89bb9965a7ee51df0ffc48e440dad632b",
          "message": "Fix crash on `include` and `extend` without arguments (#544)\n\nThe language server crashed while typing `include Foo` in a class body,\nbecause `include` without arguments raised NoMethodError:\n\n    class Foo\n      include\n    end\n\nIncludeMetaNode and ExtendMetaNode require arguments. Create them only\nwhen arguments are given, in the same way as `attr_reader`. Otherwise,\nhandle it as a normal method call, which is reported as \"wrong type of\narguments\". Ruby raises ArgumentError for it.",
          "timestamp": "2026-12-30T20:40:47+09:00",
          "tree_id": "b4b557617481ccd2e2972b89e538072116765e6a",
          "url": "https://github.com/ruby/typeprof/commit/858611d89bb9965a7ee51df0ffc48e440dad632b"
        },
        "date": 1798630956618,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 2.84,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 2.4,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 17.59,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 45.2,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d9661b38e6051ba01947438df0b95bd323aeafe1",
          "message": "Update singleton methods when `module_function` is edited (#545)\n\nAfter removing `module_function` from the following code, `Foo.bar` was\nstill defined. After adding it back, `Foo.bar` was still undefined.\n\n    module Foo\n      module_function\n\n      def bar = 42\n    end\n\nAn unchanged `def` reuses its previous result after an edit. Whether\n`module_function` precedes the `def` was only known during install, so\nthe AST diff could not see that it had changed.\n\nRecord it in DefNode when the AST is created, so that the diff compares\nit.",
          "timestamp": "2026-12-30T20:52:10+09:00",
          "tree_id": "d520b54b6cdf3bf5a2e7da971af60e15c9de03bb",
          "url": "https://github.com/ruby/typeprof/commit/d9661b38e6051ba01947438df0b95bd323aeafe1"
        },
        "date": 1798631655586,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.77,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 2.73,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 21.77,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 53.19,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0e48e414fd61f846fd0fb18305ceb6e0a86b770b",
          "message": "Fix infinite recursion when a module included in Object is removed (#546)\n\nWhen a module included in Object is removed in an editor, the analysis\nraised SystemStackError. The removed module inherits from Object while\nObject still includes it, so `child_modules` forms a cycle until the\n`include` is resolved again.\n\n`on_inner_modules_changed` had no guard against a cycle. The guard of\n`on_ancestors_updated` stopped only at the module it started from, but when\ntwo modules are removed at once, it can meet a cycle that does not contain\nthat module. Skip the modules already visited in both methods.",
          "timestamp": "2026-12-30T21:24:56+09:00",
          "tree_id": "cdf3a1e390198dc623a8c3904e18638236f97dfa",
          "url": "https://github.com/ruby/typeprof/commit/0e48e414fd61f846fd0fb18305ceb6e0a86b770b"
        },
        "date": 1798633613893,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.18,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 2.57,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 19.2,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 49.76,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d4db92ea03ca6349810f6f1441c0e69545ea5cd0",
          "message": "Output a self type for a module included in `Object` (#547)\n\nThe output was not valid RBS when a module was included in `Object`:\n\n    module Tryable\n      def try: (untyped) -> untyped\n    end\n    class Object < BasicObject\n      include Tryable\n    end\n\nIf the self type of a module is omitted, RBS assumes `Object`. This means\nthat `Tryable` needs `Object`, while `Object` includes `Tryable`, so\n`rbs validate` failed with RecursiveAncestorError.\n\nPrint `module Tryable : BasicObject`, in the same way as the core RBS\ndeclares `Kernel`. A module that already has a self type in RBS is printed\nas before.",
          "timestamp": "2026-12-30T21:36:29+09:00",
          "tree_id": "f506e98fc6eb7ec54c598fce2c1cf0aa3f67c8b9",
          "url": "https://github.com/ruby/typeprof/commit/d4db92ea03ca6349810f6f1441c0e69545ea5cd0"
        },
        "date": 1798634339130,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.44,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.68,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 27.91,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 69.4,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7a1ea3f68e4795f09a05098b70972f8cc532b234",
          "message": "Output type arguments of superclasses and mixins (#548)\n\nThe output was not valid RBS when a class inherited from a generic class,\nor included or extended a generic module:\n\n    class Headers < Hash\n    end\n    class CookieJar\n      include Enumerable\n    end\n\n`Hash` has two type parameters in the core RBS, so a subclass must pass two\ntype arguments. TypeProf printed only the name, and `rbs validate` failed\nwith InvalidTypeApplicationError. Print `untyped` for each type parameter,\nsuch as `Hash[untyped, untyped]`.\n\nHowever, the class itself may already be declared in RBS with other type\narguments:\n\n    class Profiles < Hash[Symbol, Array[String]]\n    end\n\nRBS does not allow declarations of a class to have different superclasses,\nso `Hash[untyped, untyped]` would be a SuperclassMismatchError here. Print\nthe type arguments written in RBS instead.\n\nSigClassNode keeps the original RBS types for this, because `show` of its\n`superclass_args` prints `Array[String]` as `Array[...]`.",
          "timestamp": "2026-12-30T22:17:28+09:00",
          "tree_id": "48e86d93de8b4c346294b091d98da22b76332a36",
          "url": "https://github.com/ruby/typeprof/commit/7a1ea3f68e4795f09a05098b70972f8cc532b234"
        },
        "date": 1798636814847,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.7,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.78,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 28.67,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 73.9,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f55cef6bfe6a8581d25725770f592bea5bc257a4",
          "message": "Define singleton methods for `module_function :foo` (#549)\n\n`Temperature.to_celsius` and `Temperature.to_fahrenheit` in the following\ncode were reported as undefined methods, because `module_function` was\nignored when it had arguments.\n\n    module Temperature\n      def to_celsius(fahrenheit) = (fahrenheit - 32) / 1.8\n      def to_fahrenheit(celsius) = celsius * 1.8 + 32\n\n      module_function :to_celsius, :to_fahrenheit\n    end\n\n    Temperature.to_celsius(212.0)\n    Temperature.to_fahrenheit(100.0)\n\nRecord the names given to `module_function`, and define a singleton method\ntoo for a `def` with one of those names. `module_function def foo` is\nhandled in the same way.\n\nA `def` cannot know this when its node is created, because\n`module_function :foo` comes later. So DefNode looks up the names after the\nwhole AST is created: in the AST diff and during install.",
          "timestamp": "2026-12-30T22:49:23+09:00",
          "tree_id": "7981861da88ebcf17c577ac7b3448c5f11fcdc25",
          "url": "https://github.com/ruby/typeprof/commit/f55cef6bfe6a8581d25725770f592bea5bc257a4"
        },
        "date": 1798638724524,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.73,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 4.11,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 30.96,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 76.61,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b8bae34c5a9f32e3158a0c301087e1d895fb4811",
          "message": "Output `include` and `extend` in a module (#550)\n\n`include` and `extend` were printed for classes, but not for modules:\n\n    module Helpers\n      def shout(s) = s.upcase\n    end\n    module App\n      extend Helpers\n    end\n\nThe output for `App` was empty, so RBS did not know `App.shout`. Print them\nfor modules in the same way as for classes.\n\nThis alone would make the output invalid when `Object` includes a module\nthat includes another module:\n\n    module UI\n    end\n    module DSL : BasicObject\n      include UI\n    end\n    class Object < BasicObject\n      include DSL\n    end\n\nRBS assumes `Object` as the self type of `UI` because it is omitted. This is\ncircular: `Object` includes `DSL`, `DSL` includes `UI`, and `UI` needs\n`Object`. Print `BasicObject` as the self type of `UI` too, in the same way as\nfor `DSL`, which `Object` includes directly.",
          "timestamp": "2026-12-30T23:22:29+09:00",
          "tree_id": "fba50f159e4a98a21a625e81c80caeec659a0dd3",
          "url": "https://github.com/ruby/typeprof/commit/b8bae34c5a9f32e3158a0c301087e1d895fb4811"
        },
        "date": 1798640672911,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.65,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 2.98,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 21.16,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 51.19,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cf86fb3b789fd72e5d83a3aff7c46e1721d27f26",
          "message": "Fix a crash on go to definition of attribute writers (#551)\n\nGo to definition on `name` in `user.name = \"Alice\"` raised a TypeError\nwhen the method was defined by `attr_accessor` or `attr_writer`.\n\nTo find where to jump, `mname_code_range` looks up the method name in the\narguments of `attr_accessor`. A writer is called `:name=`, but the argument\nis `:name`, so the lookup returned nil. Remove the trailing `=` from the\nmethod name before the lookup.",
          "timestamp": "2026-12-31T09:55:27+09:00",
          "tree_id": "4d849472b4a7b5704113e8191f2f4f8c003a1e65",
          "url": "https://github.com/ruby/typeprof/commit/cf86fb3b789fd72e5d83a3aff7c46e1721d27f26"
        },
        "date": 1798678667349,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.07,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.25,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 26.46,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 62.93,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1f572c39aefd837924524e1d4322422175ca3f14",
          "message": "Fix undefined method for `alias` in `class << self` (#552)\n\n`User.lookup` was reported as an undefined method:\n\n    class User\n      class << self\n        def find = new\n        alias lookup find\n      end\n    end\n    User.lookup\n\n`alias` always defined an instance method, so `lookup` was missing in the\nsingleton methods. Define a singleton method in `class << self`, in the same\nway as `def` and `attr_reader`.",
          "timestamp": "2026-12-31T10:21:25+09:00",
          "tree_id": "403eb92e677268537c69705bc3b51bdfa0d2a723",
          "url": "https://github.com/ruby/typeprof/commit/1f572c39aefd837924524e1d4322422175ca3f14"
        },
        "date": 1798680203291,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.61,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 2.96,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 20.88,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 46.36,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "84392561a62f01e05a863abcb10af76436c9f913",
          "message": "Output methods defined by `alias` (#553)\n\nA method defined by `alias` was missing in the output:\n\n    class C\n      def hello = \"hi\"\n      alias greet hello\n    end\n\nPrint `alias greet hello`, the same form as in RBS.\n\nThe following aliases are still not printed, because RBS does not allow them:\n\n* An alias of a method that is not in the output, such as one defined by\n  `define_method`.\n* An alias with the same name as another method or alias.\n* An alias of an `Object` method in a module that is included in `Object`.\n  Such a module is printed with `: BasicObject`, so RBS cannot find the\n  original method.\n\nThe cases where a method is lost are added to scenario/known-issues.",
          "timestamp": "2026-12-31T10:57:57+09:00",
          "tree_id": "c7bc5d55ba92003e5bc7ca9961199ead1aaa2a64",
          "url": "https://github.com/ruby/typeprof/commit/84392561a62f01e05a863abcb10af76436c9f913"
        },
        "date": 1798682415742,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.86,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.03,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 23.71,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 60.13,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8534edd145c24aebb2118e527e75ac17676a3aca",
          "message": "Support attribute methods in `module_function :foo` (#554)\n\nTypeProf reported `Renderer.debug = true` and `Renderer.debug` in the\nfollowing code as undefined methods, because only `def` looked up the\nnames given to `module_function`.\n\n    module Renderer\n      attr_accessor :debug\n      module_function :debug, :debug=\n    end\n\n    Renderer.debug = true\n    Renderer.debug\n\nLook them up in `attr_reader`, `attr_writer` and `attr_accessor` too, and\ndefine a singleton method for each name. The reader and the writer are\nchecked separately, because `module_function :debug` does not make\n`debug=` a singleton method.\n\nThe singleton methods use the instance variable of the module itself,\nlike `attr_accessor` in `class << self`.",
          "timestamp": "2026-12-31T11:04:26+09:00",
          "tree_id": "e7cd0f3b41cc1acb002ded32ffe988843856121d",
          "url": "https://github.com/ruby/typeprof/commit/8534edd145c24aebb2118e527e75ac17676a3aca"
        },
        "date": 1798682776904,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 2.93,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 2.24,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 18.48,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 44.81,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3ddf7b7f22887f5f908ab70ab7f442ea9f620f86",
          "message": "Support `prepend` in Ruby code (#555)\n\n`prepend` was supported only in RBS, so `C.new.hello` was reported as an\nundefined method:\n\n    module M\n      def hello = :module\n    end\n    class C\n      prepend M\n    end\n    C.new.hello\n\nHandle it in the same way as `include`. Unlike `include`, the order matters,\nbecause only the first method found is used.\n\nA module prepended to `Kernel` needs `: BasicObject` in the output. Without\nit, RBS assumes `Object`, which is circular because `Object` includes\n`Kernel`.\n\n`super` in a prepended module and `prepend` in `class << self` are not\nsupported yet.",
          "timestamp": "2026-12-31T11:36:36+09:00",
          "tree_id": "ad1a7d2938fa7931fc0ba585def5a673f98bc601",
          "url": "https://github.com/ruby/typeprof/commit/3ddf7b7f22887f5f908ab70ab7f442ea9f620f86"
        },
        "date": 1798684763786,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 5.19,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 4.16,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 32.23,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 76.38,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "24058e1c8c4a6ffcae99770be9daf3e0fda405bf",
          "message": "Merge duplicate method definitions in the output (#556)\n\n* Merge duplicate method definitions in the output\n\nA method defined more than once was printed once per definition, which is\ninvalid RBS:\n\n    class Terminal\n      if ENV[\"NO_COLOR\"]\n        def color(code) = nil\n      else\n        def color(code) = \"\\e[#{ code }m\"\n      end\n    end\n    Terminal.new.color(31)\n\n    class Terminal\n      def color: (Integer) -> nil\n      def color: (Integer) -> String\n    end\n\nPrint one `def` instead:\n\n    def color: (Integer) -> String?\n\nAll definitions are used, not only the last one, because which one runs\ndepends on the condition. The return type of a method call is already\ninferred from all of them.\n\nIf the argument and block types are the same, the return types are combined.\nThey are not printed as overloads, because a type checker may ignore the\nsecond one. Otherwise, the definitions are printed as overloads.\n\nThe definitions can also be in different files, for example when a library\nloads one of them for each platform. The `def` is printed only in the first\nfile that TypeProf analyzed.\n\n* Merge duplicate methods of Struct.new and Data.define\n\nThe methods generated by `Struct.new` were printed twice when the same\nconstant was assigned twice, as in the following test files:\n\n    # test/title_test.rb\n    Album = Struct.new(:title)\n\n    # test/year_test.rb\n    Album = Struct.new(:title, :year)\n\nMerge them in the same way as `def`. This also applies to `Data.define`.\n\n`def self.[]`, which is for `Album[\"Blue\"]`, needs its own code. TypeProf has\nno method definition for it, and printed it for each `Struct.new`. Print it\nonly for the first one, with the arguments of the merged `initialize`.",
          "timestamp": "2026-12-31T14:25:24+09:00",
          "tree_id": "e186fd62e4c20ee68114aa4581c89b5b13b59e7e",
          "url": "https://github.com/ruby/typeprof/commit/24058e1c8c4a6ffcae99770be9daf3e0fda405bf"
        },
        "date": 1798694864158,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.89,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.04,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 24.74,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 61.67,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "44a10d76012451525f6cd44252bdeae5d9b38ba0",
          "message": "Merge constants assigned in multiple files in the output (#557)\n\nA constant assigned in more than one file was printed once per file:\n\n    # terminal/plain.rb\n    class Terminal\n      COLUMNS = nil\n    end\n\n    # terminal/tty.rb\n    class Terminal\n      COLUMNS = `tput cols`.to_i\n    end\n\nThis happens when a library loads one of the files for each platform, or when\neach test file defines the constants it uses. RBS rejects a constant declared\ntwice, even in different files, and then none of the output can be loaded.\n\nPrint the declaration only in the first file that TypeProf analyzed, as for\nmethods defined in multiple files. The type does not change, because it was\nalready the union of the assignments in all files.",
          "timestamp": "2026-12-31T15:15:00+09:00",
          "tree_id": "59babd51f6434eff61c54db396b58661e429942a",
          "url": "https://github.com/ruby/typeprof/commit/44a10d76012451525f6cd44252bdeae5d9b38ba0"
        },
        "date": 1798697837609,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.29,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.38,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 25.81,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 60.61,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "401eb2ac0f1bffd1aa9d7766ce40e240ac270eea",
          "message": "Output `::` for names shadowed by an inner class or module (#558)\n\nIn the following output, `Array[String]` means `Types::Array`, because RBS\nlooks up a name from the innermost class or module:\n\n    module Types\n      class Array\n      end\n      class Tuple\n        def names: -> Array[String]\n      end\n    end\n\nThe output is invalid, or refers to a wrong class without any error.\n\nOutput `::Array[String]` in this case. Other names are still output without\n`::` to keep the output short.\n\n`show` is called recursively from many places, so a fiber-local variable is\nused to know where a name is output. It is set only in `dump_declarations`,\nso hovers and diagnostics do not change.",
          "timestamp": "2026-12-31T16:29:07+09:00",
          "tree_id": "5c1df9077792416dfbccdc83a0ff1b418904080a",
          "url": "https://github.com/ruby/typeprof/commit/401eb2ac0f1bffd1aa9d7766ce40e240ac270eea"
        },
        "date": 1798702277560,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.62,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 2.98,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 22.14,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 56.77,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "25601b5309695fdcfcf5d2f625476a260d174970",
          "message": "Fix exponential time to show nested types (#559)\n\nThe output never finished for a small recursive descent parser, because each\nmethod returns an array that contains the result of the next one twice:\n\n    def parse_or\n      left = parse_and\n      left = [left, \"||\", parse_and] while accept(\"||\")\n      left\n    end\n\n`Vertex#show` showed the same vertex again for each place it appeared in.\n\nReuse the results during a call. The result for a recursive type depended on\nwhere `show` started, because it stopped at the first vertex that appeared\nagain. Such a result cannot be reused, so types that contain each other are\nnow always `untyped` in each other, though this shows less of them.",
          "timestamp": "2026-12-31T17:57:50+09:00",
          "tree_id": "0bac3f89f238ef53137e58a71c4f5cdb3ec867eb",
          "url": "https://github.com/ruby/typeprof/commit/25601b5309695fdcfcf5d2f625476a260d174970"
        },
        "date": 1798707610788,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.86,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.05,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 24.5,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 61.58,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fde68ddfac89107cc8009405d392e5abf78a9728",
          "message": "Fix outdated types in diagnostic messages (#560)\n\nThe message for this code was `undefined method: []#lenght`, though `@items`\nis `Array[String]`:\n\n    class Cart\n      def initialize\n        @items = []\n      end\n\n      def add(name)\n        @items << name\n      end\n\n      def size\n        @items.lenght # typo\n      end\n    end\n\n    Cart.new.add(\"apple\")\n\nThe message was built when `@items.lenght` was analyzed, and the array was\nstill empty then. Adding an element does not analyze the call again, because\nthe receiver is still the same array.\n\nBuild the message when it is output, because all types are known by then.\nThis also saves time, because messages are output only with `--show-errors`.",
          "timestamp": "2026-12-31T18:15:41+09:00",
          "tree_id": "8963f59cdda10b6292c1e4f5422699d2b3d2767d",
          "url": "https://github.com/ruby/typeprof/commit/fde68ddfac89107cc8009405d392e5abf78a9728"
        },
        "date": 1798708662682,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.3,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 2.53,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 21.68,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 51.57,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0d84fdaa2992b668843c480ebca4eb32f13bce39",
          "message": "Fix type check of non-tuple values for tuple types (#561)\n\nWhen the expected type is a tuple such as `[Integer, Integer]`, a value\nthat is not a tuple was itself compared with each element type. So `100`\nwas accepted, and `Array[Integer]` was reported.\n\nIt also raised a SystemStackError when `nil` was passed to a recursive\ntype alias such as `type context = [context, String] | nil`, because\n`nil` was compared with `context` again.\n\nThe length of `Array[T]` is unknown, so accept any length. Otherwise,\ncorrect code such as `size.split(\"x\").map { |s| Integer(s) }` would be\nreported.",
          "timestamp": "2027-01-02T12:37:36+09:00",
          "tree_id": "f343500550c6a6e27b69007a9a427d0c1fab53a5",
          "url": "https://github.com/ruby/typeprof/commit/0d84fdaa2992b668843c480ebca4eb32f13bce39"
        },
        "date": 1798861180291,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.49,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 2.87,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 22.32,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 54.14,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "de38de140c5f41a21c51f295b4242f8c246046d6",
          "message": "Fix SystemStackError on type check of recursive type aliases (#562)\n\nBuilding a nested array in a loop and passing it to a recursive type\nalias raised a SystemStackError:\n\n    # type context = [context, String] | nil\n    context = nil\n    names.each { |name| context = [context, name] }\n    resolve(context)\n\nTypeProf infers one type for all assignments to the variable `context`.\nThe type contains itself, so its type check never ended.\n\nAssume a match when the check comes back to the same alias and vertex.\nThe other elements are still checked.",
          "timestamp": "2027-01-02T12:53:52+09:00",
          "tree_id": "9d7afd4ac2725961647c2a630cb0352b7d32887e",
          "url": "https://github.com/ruby/typeprof/commit/de38de140c5f41a21c51f295b4242f8c246046d6"
        },
        "date": 1798862167692,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 4.08,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.15,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 25.41,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 60.85,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "491470e2acec683832e56122471c97b7b8992e89",
          "message": "Do not output methods and constants declared in the core RBS (#563)\n\nRuby code can redefine a method that the core RBS declares:\n\n    module Kernel\n      alias original_require require\n\n      def require(path)\n        original_require(path)\n      end\n    end\n\nTypeProf generated invalid RBS for this code, because the output had\n`def require: (String) -> bool`. RBS does not allow a method to be declared\ntwice, even in a reopened module.\n\nSkip such methods in the output. Constants such as `RUBY_ENGINE` and the\ndeclarations in the RBS collection had the same problem.",
          "timestamp": "2027-01-02T14:51:19+09:00",
          "tree_id": "c3bfeb7d217e25aa22b16e68acd314a5c2f04beb",
          "url": "https://github.com/ruby/typeprof/commit/491470e2acec683832e56122471c97b7b8992e89"
        },
        "date": 1798869199824,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.41,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 2.76,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 22.62,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 51.34,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6e160c7dd2c0bceeeea961ae13a5d85f1b35007b",
          "message": "Fix `is_a?` narrowing of variables assigned literals (#564)\n\n`String` remained in the type of `paths` after this code:\n\n    paths = with_test ? [\"lib\", \"test\"] : \"lib\"\n    paths = [paths] if paths.is_a?(String)\n\nA literal already has its type when `IsAFilter` is created, so `add_edge`\nruns the filter immediately. `@neg` was not set yet at that point, and the\nfilter accepted all types. Set `@neg` first.\n\n`when Const` and `in Const => var` had the same problem.",
          "timestamp": "2027-01-02T16:05:36+09:00",
          "tree_id": "1e980a02fb92d695424c9d8257faa4b57f1ae893",
          "url": "https://github.com/ruby/typeprof/commit/6e160c7dd2c0bceeeea961ae13a5d85f1b35007b"
        },
        "date": 1798873660645,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.47,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 2.65,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 22.34,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 52.47,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1f5a6e9df545f12778e4ba54f5c82b9f66b013b3",
          "message": "Narrow types by `kind_of?` (#565)\n\n`kind_of?` is the same method as `is_a?`, but only `is_a?` narrowed the\ntype of a variable. In the following code, `join` was reported as undefined\nfor String, and the type of the expression included the array:\n\n    # value: String | [String, String]\n    value.kind_of?(Array) ? value.join(\", \") : value",
          "timestamp": "2027-01-02T16:31:41+09:00",
          "tree_id": "a2a3a7a7ff431bc94b73f3fbe9c7aa43fcd02078",
          "url": "https://github.com/ruby/typeprof/commit/1f5a6e9df545f12778e4ba54f5c82b9f66b013b3"
        },
        "date": 1798875228331,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 3.9,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.05,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 24.75,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 57.14,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "01e5d7c10da811978024727dd06203f080aa1309",
          "message": "Fix the order of `include` and `extend` (#566)\n\nIf modules define the same method or constant, Ruby gives priority to the\nlast `include`. TypeProf searched from the first one, so `LEVEL` here was\ninferred as `Caching::LEVEL`:\n\n    class Client\n      include Caching\n      include Logging\n      def level = LEVEL\n    end\n\nThe output RBS could also give priority to a different module from Ruby.\n`include A, B` gives priority to `A`, but it was output as `include A` and\n`include B`. Separate lines were output in the order the modules were\nresolved, which depends on the order of files.\n\nUse the same order as `prepend`.",
          "timestamp": "2027-01-03T01:16:11+09:00",
          "tree_id": "e017078758a3c855e4e8a944a81e73c92061dcae",
          "url": "https://github.com/ruby/typeprof/commit/01e5d7c10da811978024727dd06203f080aa1309"
        },
        "date": 1798906731222,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 5.21,
            "unit": "s"
          },
          {
            "name": "optcarrot",
            "value": 3.97,
            "unit": "s"
          },
          {
            "name": "rubygems.org",
            "value": 30.89,
            "unit": "s"
          },
          {
            "name": "redmine",
            "value": 74.23,
            "unit": "s"
          }
        ]
      }
    ],
    "Type coverage": [
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "62c7d8d9cd6d407d8e62c8b685d3866dff6e7749",
          "message": "Add a benchmark workflow for real-world projects (#449)\n\nThe scenario tests only cover small inputs, so nothing caught a change\nthat slowed the analysis down or dropped type coverage on real code.\nTrack both over time, so that a gradual regression is visible.\n\nThe same script runs on pull requests, where only a crash or a hang\nfails the job. It replaces the dog bench step, which analyzed only\nTypeProf's own source; tool/dog_bench.rb stays for ad-hoc profiling.",
          "timestamp": "2026-09-01T19:38:51+09:00",
          "tree_id": "da6224576cbd4f6afddd430f6f1437a669106009",
          "url": "https://github.com/ruby/typeprof/commit/62c7d8d9cd6d407d8e62c8b685d3866dff6e7749"
        },
        "date": 1788259248536,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 78.56,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 86.49,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 31.37,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 35.61,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1eef91dff8e1aff2050edb8c466cb07b888d7ce8",
          "message": "Bump version to v0.33.0 (#475)",
          "timestamp": "2026-09-03T23:48:35+09:00",
          "tree_id": "1f15a0d158cd5f960c5de1c584fefea2dd0a83c1",
          "url": "https://github.com/ruby/typeprof/commit/1eef91dff8e1aff2050edb8c466cb07b888d7ce8"
        },
        "date": 1788447044701,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 78.56,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 86.49,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 31.37,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 35.61,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "51983447+ahogappa@users.noreply.github.com",
            "name": "ahogappa",
            "username": "ahogappa"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7d668de074014fa08c2e4aa295a8d450adafb19c",
          "message": "Accept a Prism::ParseResult as input in place of Ruby source text (#476)\n\nService#update_rb_ast(path, parse_result) analyzes a Ruby file from a\nPrism::ParseResult that the caller has already produced. The path plays\nthe same role as before: it identifies the file, and re-submitting the\nsame path replaces the previous analysis with a diff against it.\nupdate_rb_file now reads and parses, then delegates to it.\n\nAST.parse_rb is split so the Prism.parse call is separate from building\nthe ProgramNode (AST.build_rb). A ParseResult is required rather than a\nbare Prism node because comments (`#:` annotations, `typeprof:ignore`)\nand the Prism::Source used for position encoding are only reachable\nthrough it.\n\n\nClaude-Session: https://claude.ai/code/session_01KHWGVBXpPwoYJ5QsDHLMro\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-09-07T23:27:07+09:00",
          "tree_id": "d12cd82a72416cefd78968ffd7dbb44290e668c6",
          "url": "https://github.com/ruby/typeprof/commit/7d668de074014fa08c2e4aa295a8d450adafb19c"
        },
        "date": 1788791350504,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 78.56,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 86.49,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 31.37,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 35.61,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9eb87fbd5ea914263e50cb77daa9464f29c79aef",
          "message": "Resolve type variables of a reopened declaration by position (#477)\n\n* Resolve type variables of a reopened declaration by position\n\nRBS 4.1 renamed the core's type parameters, e.g. `Array[Elem]` to\n`Array[E]`, but RBS files in rbs collections (activesupport, the rbs gem's\nown shims) still reopen them as `Array[Elem]`, which RBS allows. TypeProf\nlooked up type variables only by the names of the first declaration, so\nusing it with such a collection crashed with \"unknown type variable:\nElem\". Let SigTyVarNode fall back to the name at the same position in the\nmodule entity, which also makes the shim workaround in 91bd108a\nunnecessary.\n\n* Resolve a declaration's type parameters by position only\r\n\r\nTrying the name first got `class Hash[V, K]; def key_of: () -> V` wrong\r\nwhen the reopened declaration swaps the names.\n\nCo-authored-by: Yusuke Endoh <mame@ruby-lang.org>\n\n---------\n\nCo-authored-by: Yusuke Endoh <mame@ruby-lang.org>",
          "timestamp": "2026-09-09T11:57:31+09:00",
          "tree_id": "08a0d80cd1e003e5c415d6959c7f300cb4a461ba",
          "url": "https://github.com/ruby/typeprof/commit/9eb87fbd5ea914263e50cb77daa9464f29c79aef"
        },
        "date": 1788922786695,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 78.56,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 86.49,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 31.37,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 35.61,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "27eaeda533b59ce260a66ae9cf1a727bd1d7c325",
          "message": "Bump version to v0.33.1 (#478)",
          "timestamp": "2026-09-09T12:08:12+09:00",
          "tree_id": "b7cc4f58ae1b9657216d19ef2fc60a1777ad1df4",
          "url": "https://github.com/ruby/typeprof/commit/27eaeda533b59ce260a66ae9cf1a727bd1d7c325"
        },
        "date": 1788923433772,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 78.56,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 86.49,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 31.37,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 35.61,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "68f047980980345ca600df4b4ba9779a565ced6d",
          "message": "Give the RBS instance type its type arguments (#480)\n\nType.default_param_map built the `*instance` entry with an empty argument\nlist, so a singleton method declared to return `instance` lost its type\narguments, and crashed when that result reached a type variable check\n(SigTyVarNode#typecheck got nil instead of an actual argument). After\nbase_type the receiver is always an Instance or a Singleton, so\nget_instance_type is always defined.\n\n    table = Hash[[[\"a\", \"b\"]]]  # Hash.[] is declared as `-> instance`\n    \"foo\".gsub(/o/, table)      # gsub takes `hash[String, _ToS]`",
          "timestamp": "2026-09-12T13:35:34+09:00",
          "tree_id": "f28ba924cf9b4c7917d8e2ba8f9030e18defb4d4",
          "url": "https://github.com/ruby/typeprof/commit/68f047980980345ca600df4b4ba9779a565ced6d"
        },
        "date": 1789187852622,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 78.56,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 86.49,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 31.37,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 35.61,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "51983447+ahogappa@users.noreply.github.com",
            "name": "ahogappa",
            "username": "ahogappa"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "74f9bd8038caaeb29b9ecf7176998f5008afade1",
          "message": "Analyze the body of a lambda literal (#481)\n\n* Extract block handling from CallBaseNode into BlockNode\n\nThe parsing of block parameters, the block-local scope, and the\ninstallation of the block body lived inside CallBaseNode. Nothing there\ndepends on being a call, and a lambda literal needs exactly the same\nhandling without being a call, so it moves into its own node that a call\nholds as a subnode. Block parameters now go through AST.parse_params and\nmulti-target binding through a shared Node helper, both of which DefNode\nalready used for the same job.\n\nEvery node now answers ret_code_range, so the escape box no longer picks\na code-range method by node class; a body-bearing node points at its\nlast statement, the rest at themselves. A diagnostic on an empty block\ntherefore points at the block instead of the whole call, and a block on\n`super do ... end` no longer falls through to a debug `pp`.\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n* Analyze the body of a lambda literal\n\n`-> {}` was a stub that produced a bare Proc and never looked inside, so\nmethod calls in the body got no diagnostics, classes and methods defined\nthere were not registered, and parameters were untyped. `lambda {}` had\nnone of these gaps because it goes through the block handling of a call.\n\nLambdaNode is a BlockNode: a lambda literal builds its scope, parameters\nand body exactly like a block. It is not modeled as a `lambda` call\nbecause `->` is syntax and must not dispatch to a user-defined `lambda`\nmethod.\n\nWhere a lambda differs from a block is how the body leaves. A block's\n`return` exits the enclosing method and its `break` exits the method\nthat yielded; a lambda's `return` and `break` both exit the lambda, so\nits body gets its own return boxes and all three escapes join the value\nthe caller of #call receives.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* Bind the arguments of a lambda call like a method's\n\nA lambda literal carried a Block, which models what a yielding method\nhands to a block: positionals only. So a lambda whose parameters a block\ncannot express — rest, post, keywords — bound nothing, and the body read\nthose parameters as nil. Its arity was not checked either, and a sole\narray argument was deconstructed over the parameters the way a block\ndeconstructs one, which a lambda does not do.\n\nA lambda is entered like a method, so it now carries the formals a method\ncarries and Proc#call binds against them. The binding itself is the one\na method definition already used: pass_arguments moves off MethodDefBox\nonto FormalArguments, which is what both now hold.\n\nProc#call already received the whole ActualArguments and passed on only\nthe positionals, so the keywords and splat flags were there all along.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* Handle a block parameter list ending in a comma\n\nExtracting the block parameters into BlockNode routed them through\nparse_params, which reads the rest parameter. The previous block-only\ncode read just the requireds and the optionals, so it never met the node\n`{ |a,| }` puts there: Prism::ImplicitRestNode, which has no #name.\n\nA trailing comma is the only way to write a rest without naming it in a\nblock, and it cannot appear in a method definition or a lambda literal,\nwhere it is a syntax error.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-09-23T14:59:59+09:00",
          "tree_id": "7d022aa0539a6421a4c42331bf51f9cac6262007",
          "url": "https://github.com/ruby/typeprof/commit/74f9bd8038caaeb29b9ecf7176998f5008afade1"
        },
        "date": 1790143328328,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 78.56,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 86.49,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 31.37,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 35.61,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "92876451f5efa8651fe9c1b24f82fb72db8d2bd3",
          "message": "Fix nested destructuring after a splat in multiple assignment (#482)\n\nMultiWriteNode#install0 collected the targets after the splat by their\nown `ret` instead of the vertex behind their DummyRHSNode. A nested\ntarget (MultiTargetNode) has a nil `ret`, which blew up as the\ndestination of a graph edge in the next reinstall. The same mistake hit\nan index or attribute writer silently: it got the return vertex of its\nown call, so the assigned value never reached it.\n\n    *a, (b, c) = 1, 2, [3, 4]\n    #=> undefined method 'on_type_added' for nil",
          "timestamp": "2026-09-23T15:09:16+09:00",
          "tree_id": "7a5b881b4bbd3e575e9b7ec061eae8923c1c5cc8",
          "url": "https://github.com/ruby/typeprof/commit/92876451f5efa8651fe9c1b24f82fb72db8d2bd3"
        },
        "date": 1790143892388,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 78.56,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 86.49,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 31.37,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 35.61,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0d4edb438bfc5412b3bdc4e600938ad1f9f0992e",
          "message": "Support an unless guard in a pattern (#483)\n\nAST.create_pattern_node routed a guard to IfPatternNode only for\n:if_node, so `in pat unless cond` raised \"unknown pattern node type:\nunless_node\". IfPatternNode reads only the predicate and the guarded\npattern, so an unless guard needs no node of its own; only the sanity\ncheck differs, because Prism names the else slot `subsequent` on IfNode\nand `else_clause` on UnlessNode.",
          "timestamp": "2026-09-23T15:15:21+09:00",
          "tree_id": "9bdef8d4f893003ab8c3002cc56739794092f081",
          "url": "https://github.com/ruby/typeprof/commit/0d4edb438bfc5412b3bdc4e600938ad1f9f0992e"
        },
        "date": 1790144260704,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 78.56,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 86.49,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 31.37,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 35.61,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9f28445a992317df2463a1d8cd51b2b26cbe5d11",
          "message": "Support a lambda pattern (#485)\n\n`in ->(x) { ... }` matches by `===`, but AST.create_pattern_node had no\nbranch for :lambda_node and raised \"unknown pattern node type:\nlambda_node\". Route it through the same install_pattern0 path as the\nother value patterns; CaseMatchNode#install0 discards the pattern's\nreturn value, so returning a proc instead of the subject is harmless.\nThe subject is not passed to the lambda, so its parameter stays untyped\nand the body is not checked against the matched value.",
          "timestamp": "2026-09-23T15:19:45+09:00",
          "tree_id": "66c14075983bb73a0b4aa868b64d90a7afa1c3a7",
          "url": "https://github.com/ruby/typeprof/commit/9f28445a992317df2463a1d8cd51b2b26cbe5d11"
        },
        "date": 1790144494414,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 78.56,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 86.49,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 31.37,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 35.61,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0b54714c1e7cdfa8a83009716d5361643809e55f",
          "message": "Support BEGIN blocks (#486)\n\n`BEGIN { ... }` raised \"not supported yet: pre_execution_node\" and\naborted the whole run, unlike `END { ... }`, which was already\nsupported. BEGIN now shares its implementation with END but is installed\nbefore the surrounding statements instead of after, so a method or a\nlocal variable it defines reaches the statements that follow.",
          "timestamp": "2026-09-23T15:23:17+09:00",
          "tree_id": "fb02b95150f19fbff6525ffc65bfda8eba78cbf2",
          "url": "https://github.com/ruby/typeprof/commit/0b54714c1e7cdfa8a83009716d5361643809e55f"
        },
        "date": 1790144722674,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 78.56,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 86.49,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 31.37,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 35.61,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "84485681841ca476b980ad3c8cb04564aedc527a",
          "message": "Push benchmark results to gh-pages in a single push (#488)\n\nEach store step pushed to gh-pages, so GitHub Pages was deployed twice\nper run and the first deployment was always cancelled.",
          "timestamp": "2026-09-26T11:56:23+09:00",
          "tree_id": "29eb5aa18b217d8356b736fba067d6f6997b1803",
          "url": "https://github.com/ruby/typeprof/commit/84485681841ca476b980ad3c8cb04564aedc527a"
        },
        "date": 1790391515625,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 78.56,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 86.49,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 31.37,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 35.61,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d55c0b3efe4898dc66b397d96a126c869aa9c081",
          "message": "Analyze the benchmark projects with the RBS of their gems (#487)\n\nThe projects were analyzed with `--no-collection`, so every library\nthey use was untyped. Installing their gems and the matching RBS makes\nthe numbers reflect the way TypeProf is used on a real project, at the\ncost of a longer analysis.\n\nThe gem versions and the RBS collection are pinned to a fixed date so\nthat runs stay comparable. Bundler's cooldown does the pinning, which\navoids keeping a lockfile per project in this repository.\n\nBoth workflows run the benchmark on the same Ruby, so that the gems\ninstalled for one of them can be restored by the other.",
          "timestamp": "2026-09-26T12:00:54+09:00",
          "tree_id": "b7a9f6239d41dd90d9240ffd756c7a91f49b0e4a",
          "url": "https://github.com/ruby/typeprof/commit/d55c0b3efe4898dc66b397d96a126c869aa9c081"
        },
        "date": 1790392102270,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.68,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.02,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 35.75,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "22d6b89edcbe5d7b8230e0b372afe41b6ee57719",
          "message": "Report super outside a method instead of crashing (#484)\n\nOnly a method definition sets lenv.forward_args, which a bare `super`\nshares with `...` forwarding, so `define_method(:foo) { |x| super }` ran\na bare `raise` and surfaced as a RuntimeError with no message. Report a\ndiagnostic instead and treat the call as taking no arguments. Ruby's own\nwording differs by context, an implicit argument passing error from\ndefine_method and \"super called outside of method\" at the top level, and\nTypeProf only knows that forward_args is missing, so the message quotes\nneither.",
          "timestamp": "2026-09-26T13:11:47+09:00",
          "tree_id": "0fbb34affb902295a3e3eee0fb2b7350b57b3e53",
          "url": "https://github.com/ruby/typeprof/commit/22d6b89edcbe5d7b8230e0b372afe41b6ee57719"
        },
        "date": 1790396182574,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.68,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.02,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 35.75,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3125e3127f413280a423ebdfd1d1f69ea6bc93b7",
          "message": "Skip the subclass method lookup for calls on Object (#489)\n\nTop-level calls like `get` in Rails routes passed their arguments to\nunrelated methods such as Faraday's `get`, and walking every class on\neach call made the analysis of large projects like rubygems.org much\nslower.",
          "timestamp": "2026-09-27T02:31:25+09:00",
          "tree_id": "18b0c8ddc82c4bc5586b626f085859be6b12f65b",
          "url": "https://github.com/ruby/typeprof/commit/3125e3127f413280a423ebdfd1d1f69ea6bc93b7"
        },
        "date": 1790444044806,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.68,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.02,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 35.74,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 46.96,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2e217811de3b060cad1c48b04d74a802d9afa04c",
          "message": "Fix the scope and argument binding of a lambda literal (#490)\n\n* Give an empty block body its own local scope\n\nA block or lambda with an empty body built its DummyNilNode with the\nenclosing LocalEnv, and install0 takes the body's LocalEnv as its own.\nSo `->(x) { }` bound x in the enclosing scope, and an empty lambda took\nthe enclosing method's return and the enclosing block's break as the\nvalue #call returns. An empty block had the same bug before a lambda\nliteral was analyzed at all.\n\n* Pass keywords to a lambda without keyword parameters as a hash\n\nA method with no keyword parameters takes `f(k: 1)` as a trailing\npositional hash, but a lambda call skipped that step and reported\n`->(h) { h }.call(k: 1)` as a wrong number of arguments.\n\n* Bind the block passed to a lambda call\n\nA method call binds the block it is given to its `&b` parameter, but a\nlambda call left that parameter untyped. Proc#call already receives the\nblock, so it is bound the same way.\n\n* Bind a lambda passed with `&` through its formals\n\nA lambda given with `&` to an RBS-declared method was still bound like\na block: its rest and post parameters got nothing and its arity was\nnot checked, while the same lambda called with #call bound fully.\n\n* Analyze the keyword defaults of a block\n\nparse_params builds nodes for keyword defaults, but in a block they\nwere never installed, so a call in `{ |x: helper(1)| }` got no\ndiagnostics. A block still does not bind keywords.\n\n* Add a scenario for the return type of a block passed to super\n\nThe block of `super() { ... }` used to fall through to a debug `pp` in\nwrong_return_type and report nothing.",
          "timestamp": "2026-09-27T02:35:29+09:00",
          "tree_id": "2fe7cfc81351fe1e165c3ce0340f73bfa1c02a29",
          "url": "https://github.com/ruby/typeprof/commit/2e217811de3b060cad1c48b04d74a802d9afa04c"
        },
        "date": 1790444286904,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.68,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.02,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 35.74,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 46.96,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "371f90a1b38c8efad5e843c94981cb9797eaf2d8",
          "message": "Fix wrong arity diagnostics for .new and .[] of a Struct class (#491)\n\n* Dispatch Struct.[] to the initialize of the receiver class\n\nStruct.[] is an alias for Struct.new, but TypeProf generated it from the\nmember list independently of initialize. When a struct overrode\ninitialize, `self.[]` did not follow it: the RBS showed a stale\nsignature and valid calls were reported as wrong number of arguments.\n\n* Make the members optional in the generated Struct initialize\n\nStruct.new(:x, :y).new and Struct.new(:x, :y)[] are valid, but TypeProf\nrequired every member as an argument and reported these calls as wrong\nnumber of arguments. The omitted members are not typed as nil, so the\nreaders keep the types of the given values.",
          "timestamp": "2026-09-27T18:50:40+09:00",
          "tree_id": "ca423ccf36ab459bca68d0bb2006e366abc6c0ab",
          "url": "https://github.com/ruby/typeprof/commit/371f90a1b38c8efad5e843c94981cb9797eaf2d8"
        },
        "date": 1790502793122,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.68,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 87.95,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 35.93,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 46.96,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "08a852bce80e91c0df883b8f9d675a02fe085921",
          "message": "Fix the arguments and the lookup of super (#492)\n\n* Pass the current values of the parameters in a bare super\n\nA bare `super` passes the current values of the parameters, including\ndefaults and reassignments, but TypeProf forwarded only what the caller\ngave, as `...` does. So `def foo(x = 0) = super` called without\narguments was reported as a wrong number of arguments for the parent.\n\n`...` and anonymous or destructured parameters have no variable the\nmethod can reassign, so they are still forwarded as given. A block or\nlambda parameter can shadow a parameter of the method, so a `super` in\nit still passes the variable of the method.\n\nA named `**rest` that stays empty never ran the box merging the keywords\ninto it, so a keyword default did not reach the parent either. The box\nnow runs once when it is created.\n\n* Resolve super in a block to the enclosing method\n\nA block took the name of the method it was passed to, so\n`[1].map { super }` in `def foo` looked up `map` instead of `foo`. It\nnow takes the name of the enclosing method, as a lambda literal already\ndid.\n\nA block outside any method then has no method name, so its `super` is\nskipped instead of reported as an undefined method with an empty name.\nA block given to define_method or define_singleton_method is the body\nof another method, so it has no method name either, and a bare `super`\nin it is reported as not supported, as Ruby raises for it at runtime.",
          "timestamp": "2026-09-28T12:54:08+09:00",
          "tree_id": "a057a6f7f7ac3c345b3cfab7744b3738bf60f6ed",
          "url": "https://github.com/ruby/typeprof/commit/08a852bce80e91c0df883b8f9d675a02fe085921"
        },
        "date": 1790567811542,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.68,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 87.95,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 35.93,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 46.96,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "pvcresin0730@gmail.com",
            "name": "pvcresin",
            "username": "pvcresin"
          },
          "committer": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "distinct": true,
          "id": "5f6e05b68cc5fc94df8be16add32492ab7b2c129",
          "message": "Fix local variable inference across retry",
          "timestamp": "2026-09-28T22:12:16+09:00",
          "tree_id": "a3b1ee5e21fabd25c9c6c384f80a862fffef8cf0",
          "url": "https://github.com/ruby/typeprof/commit/5f6e05b68cc5fc94df8be16add32492ab7b2c129"
        },
        "date": 1790601297385,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.68,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 87.95,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 35.93,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 46.96,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "committer": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "distinct": true,
          "id": "95b7d7a47dfb96832b3077f28a28608a702fc2d5",
          "message": "Fill in omitted type arguments of RBS types\n\nA generic class or interface written without type arguments in RBS\n(e.g., `def gen: () -> Gen` for `Gen[T]`) made an Instance type with no\narguments, and matching it against `Gen[Integer]` passed nil as the\nactual argument, which crashed with \"undefined method 'each_type' for\nnil\". Fill in the missing arguments with their default types or\nuntyped.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-09-28T22:13:44+09:00",
          "tree_id": "9c37aea8c03ffe7117614ebc10deb5477b89595e",
          "url": "https://github.com/ruby/typeprof/commit/95b7d7a47dfb96832b3077f28a28608a702fc2d5"
        },
        "date": 1790601464933,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.68,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 87.95,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 35.93,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 46.96,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "committer": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "distinct": true,
          "id": "a375a786976e1c7b73d1705fc922f1509da6bdcf",
          "message": "Analyze a pattern guard after the pattern binds its variables\n\nIfPatternNode installed the guard before the guarded pattern, so a\nvariable bound by the pattern was still nil in the guard, and a common\nguard like `in [x] if x.even?` reported \"undefined method: nil#even?\".\nRuby evaluates the guard after the pattern matches, so install the\npattern first.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-09-28T22:22:02+09:00",
          "tree_id": "feabf04aec700eb9a807717614ae689e9f230b8b",
          "url": "https://github.com/ruby/typeprof/commit/a375a786976e1c7b73d1705fc922f1509da6bdcf"
        },
        "date": 1790601882599,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.68,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 87.95,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 35.93,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 46.96,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "committer": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "distinct": true,
          "id": "ab1bf4b0ab54e6b294408818518326375fc11c6e",
          "message": "Tell super outside a method from super in a define_method block\n\nA bare `super` without enclosing method arguments reported \"implicit\nargument passing of super is not supported here\" wherever it was, and\n`super()` outside a method reported nothing. Ruby raises \"super called\noutside of method\" at the top level, in a class body and in a block\nthere, and rejects only the bare `super` in a define_method block.\n\nCRef now records whether it is inside a method body, which a\ndefine_method block is although its method name is unknown, so the two\ncases are reported with Ruby's wording.\n\nThis also lets a define_method block keep the enclosing method's\nforward_args, which it had dropped to reject a bare `super`, so `...`\nin the block no longer reports the super diagnostic:\n\n    def self.m(...)\n      define_method(:x) { pr(...) }\n    end\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-09-28T22:25:55+09:00",
          "tree_id": "059145c3a327b087cce54af189869295dcd342fc",
          "url": "https://github.com/ruby/typeprof/commit/ab1bf4b0ab54e6b294408818518326375fc11c6e"
        },
        "date": 1790602129967,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.68,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 87.95,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 35.93,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 46.96,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "committer": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "distinct": true,
          "id": "f3b635ad1e8fc7c312f21e90a493930095cba1c9",
          "message": "Re-run the calls of Struct.[] when its builtin is set or removed\n\nStruct.[] is a builtin set on the method entity rather than a method\ndefinition, and assigning a builtin does not notify the calls that\ndepend on the entity. After editing `Pt = Struct.new(:x, :y)` into\n`Pt = Data.define(:x, :y)`, `Pt[1, 2]` still used the removed builtin\nand reported \"wrong number of arguments (2 for 0)\" instead of an\nundefined method.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-09-28T22:26:03+09:00",
          "tree_id": "5a1bb51d8866d9a616819ec3d081043fb3e47747",
          "url": "https://github.com/ruby/typeprof/commit/f3b635ad1e8fc7c312f21e90a493930095cba1c9"
        },
        "date": 1790602293401,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.68,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 87.95,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 35.93,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 46.96,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "committer": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "distinct": true,
          "id": "e40572f31ca148c0695bf3b4af73b1561407f670",
          "message": "Do not forward the optional parameters before `...`\n\n`...` forwards only the arguments it takes, but it also forwarded the\noptional parameters before it, a leftover from when a bare `super`\nshared this code (#492 gave it its own). So in\n\n    def foo(a = 1, ...) = bar(...)\n    foo(:sym, \"str\")\n\nbar received :sym as well as \"str\". A parameter cannot follow `...`, so\nthe loop over the post parameters goes away with it.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-09-28T22:29:05+09:00",
          "tree_id": "1c50f4d71ddc8e78455ef2e4c9333dd989b8e84f",
          "url": "https://github.com/ruby/typeprof/commit/e40572f31ca148c0695bf3b4af73b1561407f670"
        },
        "date": 1790602451319,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.68,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 87.95,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 35.93,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 46.96,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "committer": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "distinct": true,
          "id": "d8373fc0b5e72b18679a6d00ea8dc0a1434443fc",
          "message": "Pass the subject to a lambda pattern\n\n`in ->(x) { ... }` matches by calling the lambda with `===`, but the\nlambda pattern was installed as a plain expression, so its parameter\nstayed untyped and nothing in the body was checked against the matched\nvalue. Call `===` on it with the subject, which binds the parameters now\nthat a lambda call binds like a method's.\n\nA wrong arity is reported, as Ruby raises ArgumentError for it. The\ndiagnostic reads mid_code_range from the node, which LambdaNode now\nanswers with nil so that it points at the whole lambda.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-09-29T02:01:14+09:00",
          "tree_id": "1f88615cf458545ab3a6ccee8ab1a58de1b784c0",
          "url": "https://github.com/ruby/typeprof/commit/d8373fc0b5e72b18679a6d00ea8dc0a1434443fc"
        },
        "date": 1790615065932,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.68,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 87.95,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 35.93,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 46.96,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "distinct": true,
          "id": "e0078c17d89d1d50a13f716b9c83d9603b170f0b",
          "message": "Suppress warnings regarding Encoding.default_external\n\nCo-authored-by: Yusuke Endoh <mame@ruby-lang.org>",
          "timestamp": "2026-09-29T02:03:41+09:00",
          "tree_id": "6118aba2f2b0d13edc990443b76ecee05d4b3c4e",
          "url": "https://github.com/ruby/typeprof/commit/e0078c17d89d1d50a13f716b9c83d9603b170f0b"
        },
        "date": 1790615225319,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.68,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 87.95,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 35.93,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 46.96,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8cd8c126c3eb3f1a9a0730f64ad7619a2153eb42",
          "message": "Bump version to v0.33.2 (#500)",
          "timestamp": "2026-09-29T10:10:19+09:00",
          "tree_id": "f441ae0fe484c0f54629154b6ac1c7dd13c23210",
          "url": "https://github.com/ruby/typeprof/commit/8cd8c126c3eb3f1a9a0730f64ad7619a2153eb42"
        },
        "date": 1790644387202,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.68,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 87.95,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 35.93,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 46.96,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "pvcresin0730@gmail.com",
            "name": "pvcresin",
            "username": "pvcresin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3471536494117219114c20814549f7665302b3e1",
          "message": "Scope break values to loop bodies (#501)",
          "timestamp": "2026-10-31T14:11:34+09:00",
          "tree_id": "962b5b54fd0edc9903422c7dcd258eb876f1d86d",
          "url": "https://github.com/ruby/typeprof/commit/3471536494117219114c20814549f7665302b3e1"
        },
        "date": 1793423741532,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.68,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 87.95,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 35.93,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 46.96,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "pvcresin0730@gmail.com",
            "name": "pvcresin",
            "username": "pvcresin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "43c5d876bff135572527074a9d440470442dfee1",
          "message": "Show a tuple as an Array when elements are pushed to it (#502)\n\n`result = []; arr.each {|x| result << x }; result` was shown as `[]`\nbecause the pushed types only went to the unified element of the tuple.\nShow it as `Array[...]` when the unified element has a type that comes\nfrom none of the tuple elements.",
          "timestamp": "2026-11-30T13:32:30+09:00",
          "tree_id": "60da37ce2de05cf7b008da4dcb314eb11314aeda",
          "url": "https://github.com/ruby/typeprof/commit/43c5d876bff135572527074a9d440470442dfee1"
        },
        "date": 1796013391901,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.68,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 87.95,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 35.93,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 46.96,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "pvcresin0730@gmail.com",
            "name": "pvcresin",
            "username": "pvcresin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "49ead50167bbe15f2fbda393f897c9e45da53f43",
          "message": "Support global variable aliases (#503)\n\n`alias $new $old` was ignored, so `$new` was always untyped. Connect\nthe two global variables in both directions so that they share types.",
          "timestamp": "2026-11-30T15:23:47+09:00",
          "tree_id": "b6076443d7f505ec9257e4fb9a899296a5449fd3",
          "url": "https://github.com/ruby/typeprof/commit/49ead50167bbe15f2fbda393f897c9e45da53f43"
        },
        "date": 1796019940890,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.68,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 87.95,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 35.93,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 46.96,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "pvcresin0730@gmail.com",
            "name": "pvcresin",
            "username": "pvcresin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "86fc2b79915d37be829e05e6e1fdfd37208f09b5",
          "message": "Move resolved known issues to regular scenarios (#504)\n\nThese scenarios already pass.",
          "timestamp": "2026-11-30T23:28:11+09:00",
          "tree_id": "61664acbc1f4c502fb0f43c9c9a299d9811196d1",
          "url": "https://github.com/ruby/typeprof/commit/86fc2b79915d37be829e05e6e1fdfd37208f09b5"
        },
        "date": 1796049034065,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.68,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 87.95,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 35.93,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 46.96,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "pvcresin0730@gmail.com",
            "name": "pvcresin",
            "username": "pvcresin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9e149e7fa09e101bc51464f2a9b2699b6b235efc",
          "message": "Add more known issue scenarios (#505)",
          "timestamp": "2026-12-06T10:34:40+09:00",
          "tree_id": "c600d218ab819b7e28ef6e8d2d57440dceed4314",
          "url": "https://github.com/ruby/typeprof/commit/9e149e7fa09e101bc51464f2a9b2699b6b235efc"
        },
        "date": 1796521039763,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.68,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 87.95,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 35.93,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 46.96,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "150266136+nbifrye@users.noreply.github.com",
            "name": "nbifrye",
            "username": "nbifrye"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cec8b8dcca3bdedf073b21d5219fc22ca7674054",
          "message": "Support absolute constant paths like class ::Foo (#507)",
          "timestamp": "2026-12-06T10:59:16+09:00",
          "tree_id": "1f9dd6e357c9306097f621d4dbbc4a58b6e432d3",
          "url": "https://github.com/ruby/typeprof/commit/cec8b8dcca3bdedf073b21d5219fc22ca7674054"
        },
        "date": 1796522486896,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.68,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 87.95,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 35.93,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 46.96,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "150266136+nbifrye@users.noreply.github.com",
            "name": "nbifrye",
            "username": "nbifrye"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "36c342851c6741719aa6fb089a08eea05e129a0b",
          "message": "Fix remaining cases of absolute constant paths (#508)\n\n* Show nested declarations relative to singleton classes and Struct.new\n\n* Resolve the superclass of class ::Foo < Foo in the lexical scope\n\n* Remove the resolved known issue scenario for absolute constant paths",
          "timestamp": "2026-12-09T00:11:12+09:00",
          "tree_id": "2a56fab289373be92ccab28185dd44e5a7f77d97",
          "url": "https://github.com/ruby/typeprof/commit/36c342851c6741719aa6fb089a08eea05e129a0b"
        },
        "date": 1796742813926,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.68,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 87.95,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 35.93,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 46.96,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "150266136+nbifrye@users.noreply.github.com",
            "name": "nbifrye",
            "username": "nbifrye"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2ed68d07910420e82fd33881872f0f8c8bf1d88a",
          "message": "Support attr as an alias of attr_reader (#510)\n\nTreat `attr :name` the same as `attr_reader :name`, and move the\ncorresponding known issue scenario to the regular scenarios.",
          "timestamp": "2026-12-10T20:05:57+09:00",
          "tree_id": "9809b2391c03b94bde9559494469a4bad757c529",
          "url": "https://github.com/ruby/typeprof/commit/2ed68d07910420e82fd33881872f0f8c8bf1d88a"
        },
        "date": 1796900922491,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.68,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 87.95,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 35.93,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 46.96,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "150266136+nbifrye@users.noreply.github.com",
            "name": "nbifrye",
            "username": "nbifrye"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "da93e948c7643edce3be78c529e0395fbc0d3cab",
          "message": "Quote record keys that are not valid identifiers (#512)\n\nShow record fields with the `key => type` form unless the key is a\nsymbol that can be written as `key:`, as RBS does. This also keeps\nstring keys such as `\"name\"` from being shown as symbol keys. Move\nthe corresponding known issue scenarios to the regular scenarios.",
          "timestamp": "2026-12-12T11:26:05+09:00",
          "tree_id": "cd602def16c7a35dcd8371fb0ef72dadfbfdadde",
          "url": "https://github.com/ruby/typeprof/commit/da93e948c7643edce3be78c529e0395fbc0d3cab"
        },
        "date": 1797042498747,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.68,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 87.95,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 35.93,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 46.96,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dcb7e5d57402842118243a452f3039abadd9cb15",
          "message": "Add a CI check that incremental updates match a fresh analysis (#513)\n\nBugs that make an incremental update differ from a fresh analysis have\nbeen found only after they were merged, such as the one fixed in f3b635ad.\n\nThe existing ones are listed so that only new ones fail. A fixed one\nmust also be removed, so that it cannot come back unnoticed. This needs\nthe check to give the same result for the same code every time.",
          "timestamp": "2026-12-12T19:34:35+09:00",
          "tree_id": "9514a3fc98ae9ea9b1eb09ca97e37223a6972c0f",
          "url": "https://github.com/ruby/typeprof/commit/dcb7e5d57402842118243a452f3039abadd9cb15"
        },
        "date": 1797071832099,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.68,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 87.95,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 35.93,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 46.96,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "150266136+nbifrye@users.noreply.github.com",
            "name": "nbifrye",
            "username": "nbifrye"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c9f0c23ce5977786c8caf6e5e6de9d0b75a82a27",
          "message": "Use the right-hand side as the value of attribute assignments (#514)\n\nIn Ruby, `recv.foo = v`, `recv[k] = v` and their compound forms such as\n`recv.foo += v` evaluate to the assigned value, or to the current value\nwhen `||=` or `&&=` short-circuits, whatever `foo=` or `[]=` returns.\nUse the type of the last argument as the type of such calls, adding nil\nwhen the receiver of `recv&.foo = v` may be nil, and move the\ncorresponding known issue scenario to the regular scenarios.",
          "timestamp": "2026-12-19T17:41:00+09:00",
          "tree_id": "218004c89d09ef91af3dd3bdb368109ad4b672a5",
          "url": "https://github.com/ruby/typeprof/commit/c9f0c23ce5977786c8caf6e5e6de9d0b75a82a27"
        },
        "date": 1797669812176,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "150266136+nbifrye@users.noreply.github.com",
            "name": "nbifrye",
            "username": "nbifrye"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f58e6142e6e31bb54de10eac46cd583e52310b34",
          "message": "Quote method names that are not valid in RBS (#516)\n\nShow method names in backquotes unless RBS can parse them as they are,\nin the same way as RBS::Writer. This fixes the writer methods of\nStruct members such as `bar?`, which were shown as `def bar?=: ...`.\nMove the corresponding known issue scenario to the regular scenarios,\nand add a scenario that checks that a non-ASCII method name is quoted\nlike RBS::Writer does while operator method names are not.",
          "timestamp": "2026-12-20T11:51:03+09:00",
          "tree_id": "9694a02b41e139fc1a862210ea2007c19076627d",
          "url": "https://github.com/ruby/typeprof/commit/f58e6142e6e31bb54de10eac46cd583e52310b34"
        },
        "date": 1797735227351,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "731f359f84566bea57346bb8522524d7df6ac0fd",
          "message": "Add a link to the benchmark results in README (#511)\n\nThe benchmark results are published on GitHub Pages, but nothing in the\nrepository pointed to them, so contributors had no way to find them.",
          "timestamp": "2026-12-20T11:52:07+09:00",
          "tree_id": "aef255748b8ff925b06e83207982a612e3b782d5",
          "url": "https://github.com/ruby/typeprof/commit/731f359f84566bea57346bb8522524d7df6ac0fd"
        },
        "date": 1797735383169,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "andypandy0527@berkeley.edu",
            "name": "Andy Zhang",
            "username": "ChinesePrince07"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a1ca7dd42cc1d0285d1f75a01556d704e487c75e",
          "message": "Reject RBS overloads with missing required keywords (#515)\n\n* Reject RBS overloads with missing required keywords\n\nCo-authored-by: OpenAI Codex (GPT-6) <noreply@openai.com>\n\n* Match forwarded keyword alternatives separately and keep dynamic rest keys\n\nCo-authored-by: OpenAI Codex (GPT-6) <noreply@openai.com>\n\n---------\n\nCo-authored-by: OpenAI Codex (GPT-6) <noreply@openai.com>",
          "timestamp": "2026-12-20T16:49:37+09:00",
          "tree_id": "178c21dcd0a2e98f518d08d8eef0d42df5100618",
          "url": "https://github.com/ruby/typeprof/commit/a1ca7dd42cc1d0285d1f75a01556d704e487c75e"
        },
        "date": 1797753125853,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "304d0da896c041be292a2fb43d2eea5f5d0117df",
          "message": "Report forwarded keywords that match no RBS overload (#517)\n\nForwarding with `...` merges the keywords of several calls into one\nvertex. An overload matches when any of them is accepted, so a call\nwith a wrong keyword type was no longer reported when another call\nmatched.\n\nTrack which keyword alternatives each matching overload accepts, and\nreport a diagnostic when some alternative is accepted by none. If the\npreferred overload group leaves an alternative unmatched, also try the\nrest-positional group.",
          "timestamp": "2026-12-20T17:16:13+09:00",
          "tree_id": "9bc700051d46f08846af623478ab779f1145a3ba",
          "url": "https://github.com/ruby/typeprof/commit/304d0da896c041be292a2fb43d2eea5f5d0117df"
        },
        "date": 1797754706926,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6b4d60c7cd3a69343ce34a3361042b1cd847d466",
          "message": "Fix crash on `&nil` parameters (#518)\n\n* Update Prism to 2.3.0 in Gemfile.lock\n\nPrism 1.9.0 cannot parse the syntax added in Ruby 4.1, so CI could not\ntest it.\n\nPrism 2.0 or later parses with the syntax of the running Ruby by default.\nOn Ruby 3.3, `it` is therefore a method call, and the scenarios that use\nit as a block parameter fail.\n\n* Fix crash on `&nil` parameters\n\nRuby 4.1 allows `def foo(&nil)` to declare that a method accepts no block.\nTypeProf raised a NoMethodError on it, because the node that Prism returns\nfor `&nil` has no name.",
          "timestamp": "2026-12-22T18:41:53+09:00",
          "tree_id": "edfb801a0c022e5cd720228bb953bc4121531460",
          "url": "https://github.com/ruby/typeprof/commit/6b4d60c7cd3a69343ce34a3361042b1cd847d466"
        },
        "date": 1797932673882,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a9903f2abe29055627440a7a30970e8639a964d4",
          "message": "Run known-issue scenarios with their current behavior (#509)\n\nKnown-issue scenarios were excluded from the tests, so nobody noticed\nwhen one of them got fixed. Running them showed that each one stopped\nat its first failing check, so the current behavior of the later checks\nwas unknown, and two of them crashed.\n\n`## expected` holds the expected output, and the check directive after\nit holds the current output. `## raises` records the exception of a\nscenario that crashes. The test fails when the output matches\n`## expected` or the exception is no longer raised, so that a fixed\nissue is moved out of scenario/known-issues.",
          "timestamp": "2026-12-22T19:30:47+09:00",
          "tree_id": "ed806c08b1caa3c9545ec003aeee5a991cc546a7",
          "url": "https://github.com/ruby/typeprof/commit/a9903f2abe29055627440a7a30970e8639a964d4"
        },
        "date": 1797935566152,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "398d0a9802f0dda33e45ed1aa08c25fb606def87",
          "message": "Automate creating the release pull request (#520)\n\nEvery release meant pushing the branch and copying the generated\nrelease notes into the pull request by hand.",
          "timestamp": "2026-12-22T20:32:42+09:00",
          "tree_id": "39378932684426bab39d0a7c701d144a3279c60d",
          "url": "https://github.com/ruby/typeprof/commit/398d0a9802f0dda33e45ed1aa08c25fb606def87"
        },
        "date": 1797939288262,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "committer": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "distinct": true,
          "id": "59203364aafc44741230b79b07ec2d97e45bef1d",
          "message": "Add a known issue scenario for an untyped hash splatted as keywords\n\nWhen an untyped hash is splatted after a named keyword, the type of the\nnamed keyword leaks into the values of the splatted hash. An RBS method\nthat requires another keyword then reports \"wrong type of arguments\".",
          "timestamp": "2026-12-23T22:03:57+09:00",
          "tree_id": "03ca30ee0254a2c9753aaf32daab338989e0beeb",
          "url": "https://github.com/ruby/typeprof/commit/59203364aafc44741230b79b07ec2d97e45bef1d"
        },
        "date": 1798031169935,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "mame@ruby-lang.org",
            "name": "Yusuke Endoh",
            "username": "mame"
          },
          "distinct": true,
          "id": "1a106f8a84ebfc61a5b214b66bb9b8f91177a3b7",
          "message": "Bump version to v0.33.3",
          "timestamp": "2026-12-23T22:12:54+09:00",
          "tree_id": "e54e17854847892ace3de51b56883f3bb0b5d364",
          "url": "https://github.com/ruby/typeprof/commit/1a106f8a84ebfc61a5b214b66bb9b8f91177a3b7"
        },
        "date": 1798031693575,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "agarwalvikash209@gmail.com",
            "name": "Vikash Agarwal",
            "username": "vikashagarwal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e5082b8c2fc3309c38971d179f439a739cfb37bc",
          "message": "Do not show placeholder names of anonymous parameters (#523)\n\nWith --show-parameter-names, the parameters `*`, `**` and `...` were shown\nwith the placeholder that TypeProf uses for them internally, such as\n`*untyped *anonymous_rest`, which is not valid RBS. Show only their type.\n\nCo-authored-by: Vikash Agarwal <10206098+vikashagarwal@users.noreply.github.com>",
          "timestamp": "2026-12-26T16:19:56+09:00",
          "tree_id": "952f57340edfa6eb6b1fd195bf3c56886e525bd8",
          "url": "https://github.com/ruby/typeprof/commit/e5082b8c2fc3309c38971d179f439a739cfb37bc"
        },
        "date": 1798269736637,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "43022735356595029e1b2cd25312583a62e63364",
          "message": "Remove methods of deleted RBS `attr_accessor` (#525)\n\nDeleting `attr_accessor` from an RBS file did not remove its methods, so\ncalls to them were not reported. Each edit of the file also added them\nagain, which duplicated diagnostics.\n\n`install0` alone does not commit the changes of a node, so there was\nnothing to roll back.",
          "timestamp": "2026-12-26T17:45:24+09:00",
          "tree_id": "9dbae0f93aaf7c1260d1a42829c75f6a06d6dc70",
          "url": "https://github.com/ruby/typeprof/commit/43022735356595029e1b2cd25312583a62e63364"
        },
        "date": 1798274858601,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "79bdef326b2b3c977485a13c2db7b060584c38d5",
          "message": "Detect removed trailing elements in AST diff (#526)\n\nAfter editing `[1, \"str\"]` to `[1]` in a method, the type was still\n`[Integer, String]`. Hash literals and the exception list of `rescue`\nhad the same problem.\n\n`zip` ignores the extra elements of its argument, so the method looked\nunchanged and its old result was reused.",
          "timestamp": "2026-12-26T18:13:05+09:00",
          "tree_id": "83cbd6d53836e10cb84600a8caeade7e0f13cc7a",
          "url": "https://github.com/ruby/typeprof/commit/79bdef326b2b3c977485a13c2db7b060584c38d5"
        },
        "date": 1798276517944,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bc731791382f46205e19c9e7363a5476c20aa54a",
          "message": "Report errors in `&:sym` calls after an edit (#527)\n\nIf `apply_to` yields its argument, editing `apply_to(\"1\", &:to_i)` to\n`apply_to(:sym, &:to_i)` did not report the undefined method.\n\nAs `apply_to` itself did not change, its boxes were moved to the new AST\nnode. The boxes of symbol procs are not in the ChangeSet and were left\nbehind, so the error was added to the old node.",
          "timestamp": "2026-12-26T18:25:13+09:00",
          "tree_id": "e3d5812a261cc84bf1f2886f83bea0cd0dcd814c",
          "url": "https://github.com/ruby/typeprof/commit/bc731791382f46205e19c9e7363a5476c20aa54a"
        },
        "date": 1798277252359,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "078365ee0240a70c714160825a06f93c09d7ddd9",
          "message": "Re-run calls when a splatted argument changes (#529)\n\nThe result of `take(*ary)` became `untyped` when `ary` was edited, or\nwhen the method that returns `ary` was defined after the call.\n\nThe call depended on the types of the elements, but not on the array\nthat has them.",
          "timestamp": "2026-12-26T18:55:29+09:00",
          "tree_id": "60d2636eb0985be4e2bee3852b69218d75f40b03",
          "url": "https://github.com/ruby/typeprof/commit/078365ee0240a70c714160825a06f93c09d7ddd9"
        },
        "date": 1798279087811,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "db409f7e212ea13ce1f4c0c44da5e37d1db7f6ec",
          "message": "Fix crash on too many type arguments (#528)\n\nAn RBS type such as `Foo[Integer]` raised a NoMethodError if `Foo` has\nno type parameters. Report it as a type mismatch, in the same way as a\ntype with an unknown class name.\n\nThe known issue scenario expected the output to be `Foo[Integer]`, but\nthat is not valid RBS.",
          "timestamp": "2026-12-26T18:57:36+09:00",
          "tree_id": "ce3f7c39b50b0f803ec8700ab92c6e2914ef6050",
          "url": "https://github.com/ruby/typeprof/commit/db409f7e212ea13ce1f4c0c44da5e37d1db7f6ec"
        },
        "date": 1798279222001,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "agarwalvikash209@gmail.com",
            "name": "Vikash Agarwal",
            "username": "vikashagarwal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5b0b841afe2a81f52726b4bfbdac73396edfa842",
          "message": "Fix crash on `yield` in the default value of a parameter (#530)\n\nThe default values were installed before the block of the method, so\n`def foo(x = yield)` raised \"*given_block\" and the file was skipped.\n\nCo-authored-by: Vikash Agarwal <10206098+vikashagarwal@users.noreply.github.com>",
          "timestamp": "2026-12-29T16:32:35+09:00",
          "tree_id": "389aad1d33170cc8c1a467ab325b4dcc7ed4d80d",
          "url": "https://github.com/ruby/typeprof/commit/5b0b841afe2a81f52726b4bfbdac73396edfa842"
        },
        "date": 1798529737781,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bffeef2702561df5f6da700001797a62b725f316",
          "message": "Run the benchmark on Ruby 4.0 in pull requests (#532)\n\nThe benchmark fails in pull requests since CI started to use Ruby 4.1.\nIt analyzes rubygems.org with its gems as of 2026-09-01, and datadog,\none of them, did not support Ruby 4.1 at that time.\n\nRuby 4.0 is the version the benchmark workflow uses on master.",
          "timestamp": "2026-12-30T14:34:05+09:00",
          "tree_id": "9fe63f108d625c6c2055d81d28c000efb2a035b3",
          "url": "https://github.com/ruby/typeprof/commit/bffeef2702561df5f6da700001797a62b725f316"
        },
        "date": 1798609005762,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "29a10545f5d7b52d0def688ca6e0d48ebe00c258",
          "message": "Fix crash on a superclass of a non-static class (#531)\n\n`class x::Foo < Bar` raised a NoMethodError because `Bar` was installed\nwithout being defined. Define the superclass even if the class path is not\nstatic, so that errors in the superclass expression are still reported.",
          "timestamp": "2026-12-30T14:37:43+09:00",
          "tree_id": "f5448570e4f1bfb9ff55923ad2c5299293393ef9",
          "url": "https://github.com/ruby/typeprof/commit/29a10545f5d7b52d0def688ca6e0d48ebe00c258"
        },
        "date": 1798609217062,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "79757ebe77aa86dcbd5e83f6add06d400ceef0f9",
          "message": "Fix infinite loop on a generic method with a wrong return type (#533)\n\nThe analysis never finished if a method declared as `[T] (T) -> Integer`\nreturned its argument.\n\nEach run of the method's box created a new vertex for `T`, and thus a new\ntype for the argument. The return value then changed as well, which re-ran\nthe box. Create the vertex only once for each type parameter.",
          "timestamp": "2026-12-30T15:18:31+09:00",
          "tree_id": "4345ccd45c97f287d8a68cdb2f0e711a5944a245",
          "url": "https://github.com/ruby/typeprof/commit/79757ebe77aa86dcbd5e83f6add06d400ceef0f9"
        },
        "date": 1798611668818,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0ec22229a3ddca9b4ffaa42500a87348bc7d7049",
          "message": "Close `class Object` before a top-level module (#534)\n\nWhen a module followed a top-level method, its `module` line was printed\nbefore the `end` of `class Object`. The module was declared as\n`Object::M` instead of `M`, so references to `M::Foo` made the RBS\ninvalid.\n\nClose `class Object` first, as is already done for classes.",
          "timestamp": "2026-12-30T16:04:58+09:00",
          "tree_id": "d3c82b652b53378d0c19ae32ae59c0482832a917",
          "url": "https://github.com/ruby/typeprof/commit/0ec22229a3ddca9b4ffaa42500a87348bc7d7049"
        },
        "date": 1798614454287,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f1e1d9cee06a9fc2a898c0e9e3d833042b00265a",
          "message": "Close `class Object` before a top-level constant (#535)\n\nWhen a constant followed a top-level method, it was printed before the\n`end` of `class Object`. The constant was declared as `Object::X`\ninstead of `X`.\n\nClose `class Object` first, as is already done for classes and modules.",
          "timestamp": "2026-12-30T16:25:29+09:00",
          "tree_id": "a7b80b0bba86240889f6610679ff0bd579eeaebd",
          "url": "https://github.com/ruby/typeprof/commit/f1e1d9cee06a9fc2a898c0e9e3d833042b00265a"
        },
        "date": 1798615662118,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6ebe18c332cfbb920d2f71c2c643a7af0dc5350f",
          "message": "Print `**untyped` when no extra keywords are passed (#536)\n\nWhen `def foo(k:, **o)` was only called as `foo(k: 1)`, its signature was\nprinted as `(k: Integer, **) -> Integer`. RBS requires a type after `**`,\nso the whole output could not be parsed.\n\nThe type of `o` is an empty record in this case, and it has no value types\nto print. Use `untyped`, which is already printed when `foo` is not called.",
          "timestamp": "2026-12-30T16:52:18+09:00",
          "tree_id": "dcf4452e6a66e18179ab6f6ecbc4abda0a388ab8",
          "url": "https://github.com/ruby/typeprof/commit/6ebe18c332cfbb920d2f71c2c643a7af0dc5350f"
        },
        "date": 1798617281005,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "277921288a0e383463d17a20a7ab9ff02bf372c2",
          "message": "Output `module` for `class << Mod` of a module (#538)\n\n`class << M` outside of `module M` was printed as `class M`, even if `M` is\na module. This conflicted with the declaration of `module M` and made the\nRBS invalid.\n\nPrint `module M` if `M` is defined or declared as a module. A module cannot\nbe identified by the lack of a superclass, because a class whose superclass\nis unknown does not have one either.",
          "timestamp": "2026-12-30T17:33:47+09:00",
          "tree_id": "6d14389050dfb06741a6b53ec1a1544a9baa22cb",
          "url": "https://github.com/ruby/typeprof/commit/277921288a0e383463d17a20a7ab9ff02bf372c2"
        },
        "date": 1798619769155,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5886ada4d436bcf6b8bdbdd69a95b58fcd8cf369",
          "message": "Do not output a constant with the same name as a class (#537)\n\nWhen a constant had the same name as a class, both were printed:\n\n    Reader: (singleton(File) | singleton(Reader))\n    class Reader\n    end\n\nRBS cannot declare the same name twice, so this was a\nDuplicatedDeclarationError. Print only the class, because printing only\nthe constant would lose its methods.\n\nOnly classes and modules defined in Ruby are checked. A class declared\nonly in RBS is not printed, so its constant is still needed.\n\nThe scenario for absolute constant paths expected the invalid output.",
          "timestamp": "2026-12-30T18:06:01+09:00",
          "tree_id": "643a0e5f61ed8458504a669150c34d33dcbad6e9",
          "url": "https://github.com/ruby/typeprof/commit/5886ada4d436bcf6b8bdbdd69a95b58fcd8cf369"
        },
        "date": 1798621707131,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "212f24c0fc2d2ecd44e2156723be11edcadf1664",
          "message": "Fix infinite loop on a record type in RBS (#539)\n\nThe analysis never finished if a method declared as\n`({ a: Integer }) -> { a: Integer }` returned its argument. It also\nhappened without any user-written RBS, because NilClass#to_h is declared\nas `() -> {}`:\n\n    def options(node)\n      return unless node\n      node.options || options(node.parent).to_h\n    end\n\nEach run of a box created a new vertex for the keys of the record, and\nthus a new type for the same record. When the record flowed back into the\nbox, it re-ran the box forever. Share one vertex for the keys, like\nGlobalEnv#untyped_arg.",
          "timestamp": "2026-12-30T18:32:25+09:00",
          "tree_id": "3c9bc528f235707da4494a46591ef874cebb2fa6",
          "url": "https://github.com/ruby/typeprof/commit/212f24c0fc2d2ecd44e2156723be11edcadf1664"
        },
        "date": 1798623287788,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "58b10160b99fa6e20b6ee58702bcb7d008061b92",
          "message": "Fix infinite loop on a recursive call in a `send` block (#540)\n\nThe analysis of the following code never finished.\n\n    def foo(x)\n      x.__send__(:each) {|y| foo(y) }\n    end\n    foo([1])\n\nThe box for `__send__` creates another box for the `each` call. It was\ndestroyed and created again each time the `__send__` box ran.\n\nBecause the block passes `y` to `foo`, destroying the `each` box removed\nthe type of `y` from `x`, and the new box added it again. `x` is the\nreceiver of `__send__`, so each change re-ran the `__send__` box.\n\nReuse the `each` box while the receiver type, the method name and the\narguments are the same.",
          "timestamp": "2026-12-30T18:45:45+09:00",
          "tree_id": "937a325afc953d8bb871fc365f32ec1c49f5f8b3",
          "url": "https://github.com/ruby/typeprof/commit/58b10160b99fa6e20b6ee58702bcb7d008061b92"
        },
        "date": 1798624063982,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a4609a7ea15d3be94ebca5b2db342da0dd06ac1b",
          "message": "Output type parameters of a reopened generic class (#541)\n\nWhen Ruby code reopened a class that has type parameters in RBS, the class\nwas printed without them:\n\n    class Array\n      def second: -> untyped\n    end\n\nRBS requires every declaration of a class to have the same type parameters.\nThe core RBS declares `class Array[unchecked out E]`, so `rbs validate`\nfailed with GenericParameterMismatchError.\n\nPrint the type parameters as written in the RBS declaration.",
          "timestamp": "2026-12-30T19:05:30+09:00",
          "tree_id": "3d34142f2fb34a895259805ac074cae45e2eb068",
          "url": "https://github.com/ruby/typeprof/commit/a4609a7ea15d3be94ebca5b2db342da0dd06ac1b"
        },
        "date": 1798625285437,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "590961b065bc1dec2f859d2f851d8c6afa5cdf5c",
          "message": "Treat `include` in `class << self` as `extend` (#542)\n\n`include Helpers` in `class << self` was recorded as an include of the\nclass itself, and it was also printed as `include Helpers`. The methods of\n`Helpers` were not found in singleton methods:\n\n    class Foo\n      class << self\n        include Helpers\n        def bar = helper # undefined method: singleton(Foo)#helper\n      end\n    end\n\nIt adds the methods to the singleton class, so it is equivalent to\n`extend Helpers` in the class.",
          "timestamp": "2026-12-30T19:19:00+09:00",
          "tree_id": "a67b5b6498310946fbb9eca821bfd36082b69946",
          "url": "https://github.com/ruby/typeprof/commit/590961b065bc1dec2f859d2f851d8c6afa5cdf5c"
        },
        "date": 1798626083946,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a3dae40c1a139a2d499545afcb12dc72428f68ed",
          "message": "Define methods for `private attr_reader :foo` (#543)\n\n`private attr_reader :foo` did not define `foo`, so calling it was\nreported as an undefined method. `attr_reader` was handled only when it\nwas written directly in a class body, not as an argument. Handle it in\nthe arguments of `private`, `public` and `protected` too.\n\nWith this change, `private attr_accessor` without arguments would crash\nthe language server while typing, as `attr_accessor` alone already did.\nCheck the arguments of `attr_writer` and `attr_accessor`, in the same\nway as `attr_reader`.",
          "timestamp": "2026-12-30T19:32:42+09:00",
          "tree_id": "cb7d737bebb189802b3a90efa4980a4cf648d15c",
          "url": "https://github.com/ruby/typeprof/commit/a3dae40c1a139a2d499545afcb12dc72428f68ed"
        },
        "date": 1798626899052,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "858611d89bb9965a7ee51df0ffc48e440dad632b",
          "message": "Fix crash on `include` and `extend` without arguments (#544)\n\nThe language server crashed while typing `include Foo` in a class body,\nbecause `include` without arguments raised NoMethodError:\n\n    class Foo\n      include\n    end\n\nIncludeMetaNode and ExtendMetaNode require arguments. Create them only\nwhen arguments are given, in the same way as `attr_reader`. Otherwise,\nhandle it as a normal method call, which is reported as \"wrong type of\narguments\". Ruby raises ArgumentError for it.",
          "timestamp": "2026-12-30T20:40:47+09:00",
          "tree_id": "b4b557617481ccd2e2972b89e538072116765e6a",
          "url": "https://github.com/ruby/typeprof/commit/858611d89bb9965a7ee51df0ffc48e440dad632b"
        },
        "date": 1798630957596,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d9661b38e6051ba01947438df0b95bd323aeafe1",
          "message": "Update singleton methods when `module_function` is edited (#545)\n\nAfter removing `module_function` from the following code, `Foo.bar` was\nstill defined. After adding it back, `Foo.bar` was still undefined.\n\n    module Foo\n      module_function\n\n      def bar = 42\n    end\n\nAn unchanged `def` reuses its previous result after an edit. Whether\n`module_function` precedes the `def` was only known during install, so\nthe AST diff could not see that it had changed.\n\nRecord it in DefNode when the AST is created, so that the diff compares\nit.",
          "timestamp": "2026-12-30T20:52:10+09:00",
          "tree_id": "d520b54b6cdf3bf5a2e7da971af60e15c9de03bb",
          "url": "https://github.com/ruby/typeprof/commit/d9661b38e6051ba01947438df0b95bd323aeafe1"
        },
        "date": 1798631656423,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0e48e414fd61f846fd0fb18305ceb6e0a86b770b",
          "message": "Fix infinite recursion when a module included in Object is removed (#546)\n\nWhen a module included in Object is removed in an editor, the analysis\nraised SystemStackError. The removed module inherits from Object while\nObject still includes it, so `child_modules` forms a cycle until the\n`include` is resolved again.\n\n`on_inner_modules_changed` had no guard against a cycle. The guard of\n`on_ancestors_updated` stopped only at the module it started from, but when\ntwo modules are removed at once, it can meet a cycle that does not contain\nthat module. Skip the modules already visited in both methods.",
          "timestamp": "2026-12-30T21:24:56+09:00",
          "tree_id": "cdf3a1e390198dc623a8c3904e18638236f97dfa",
          "url": "https://github.com/ruby/typeprof/commit/0e48e414fd61f846fd0fb18305ceb6e0a86b770b"
        },
        "date": 1798633614731,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d4db92ea03ca6349810f6f1441c0e69545ea5cd0",
          "message": "Output a self type for a module included in `Object` (#547)\n\nThe output was not valid RBS when a module was included in `Object`:\n\n    module Tryable\n      def try: (untyped) -> untyped\n    end\n    class Object < BasicObject\n      include Tryable\n    end\n\nIf the self type of a module is omitted, RBS assumes `Object`. This means\nthat `Tryable` needs `Object`, while `Object` includes `Tryable`, so\n`rbs validate` failed with RecursiveAncestorError.\n\nPrint `module Tryable : BasicObject`, in the same way as the core RBS\ndeclares `Kernel`. A module that already has a self type in RBS is printed\nas before.",
          "timestamp": "2026-12-30T21:36:29+09:00",
          "tree_id": "f506e98fc6eb7ec54c598fce2c1cf0aa3f67c8b9",
          "url": "https://github.com/ruby/typeprof/commit/d4db92ea03ca6349810f6f1441c0e69545ea5cd0"
        },
        "date": 1798634339712,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7a1ea3f68e4795f09a05098b70972f8cc532b234",
          "message": "Output type arguments of superclasses and mixins (#548)\n\nThe output was not valid RBS when a class inherited from a generic class,\nor included or extended a generic module:\n\n    class Headers < Hash\n    end\n    class CookieJar\n      include Enumerable\n    end\n\n`Hash` has two type parameters in the core RBS, so a subclass must pass two\ntype arguments. TypeProf printed only the name, and `rbs validate` failed\nwith InvalidTypeApplicationError. Print `untyped` for each type parameter,\nsuch as `Hash[untyped, untyped]`.\n\nHowever, the class itself may already be declared in RBS with other type\narguments:\n\n    class Profiles < Hash[Symbol, Array[String]]\n    end\n\nRBS does not allow declarations of a class to have different superclasses,\nso `Hash[untyped, untyped]` would be a SuperclassMismatchError here. Print\nthe type arguments written in RBS instead.\n\nSigClassNode keeps the original RBS types for this, because `show` of its\n`superclass_args` prints `Array[String]` as `Array[...]`.",
          "timestamp": "2026-12-30T22:17:28+09:00",
          "tree_id": "48e86d93de8b4c346294b091d98da22b76332a36",
          "url": "https://github.com/ruby/typeprof/commit/7a1ea3f68e4795f09a05098b70972f8cc532b234"
        },
        "date": 1798636815926,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f55cef6bfe6a8581d25725770f592bea5bc257a4",
          "message": "Define singleton methods for `module_function :foo` (#549)\n\n`Temperature.to_celsius` and `Temperature.to_fahrenheit` in the following\ncode were reported as undefined methods, because `module_function` was\nignored when it had arguments.\n\n    module Temperature\n      def to_celsius(fahrenheit) = (fahrenheit - 32) / 1.8\n      def to_fahrenheit(celsius) = celsius * 1.8 + 32\n\n      module_function :to_celsius, :to_fahrenheit\n    end\n\n    Temperature.to_celsius(212.0)\n    Temperature.to_fahrenheit(100.0)\n\nRecord the names given to `module_function`, and define a singleton method\ntoo for a `def` with one of those names. `module_function def foo` is\nhandled in the same way.\n\nA `def` cannot know this when its node is created, because\n`module_function :foo` comes later. So DefNode looks up the names after the\nwhole AST is created: in the AST diff and during install.",
          "timestamp": "2026-12-30T22:49:23+09:00",
          "tree_id": "7981861da88ebcf17c577ac7b3448c5f11fcdc25",
          "url": "https://github.com/ruby/typeprof/commit/f55cef6bfe6a8581d25725770f592bea5bc257a4"
        },
        "date": 1798638725259,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b8bae34c5a9f32e3158a0c301087e1d895fb4811",
          "message": "Output `include` and `extend` in a module (#550)\n\n`include` and `extend` were printed for classes, but not for modules:\n\n    module Helpers\n      def shout(s) = s.upcase\n    end\n    module App\n      extend Helpers\n    end\n\nThe output for `App` was empty, so RBS did not know `App.shout`. Print them\nfor modules in the same way as for classes.\n\nThis alone would make the output invalid when `Object` includes a module\nthat includes another module:\n\n    module UI\n    end\n    module DSL : BasicObject\n      include UI\n    end\n    class Object < BasicObject\n      include DSL\n    end\n\nRBS assumes `Object` as the self type of `UI` because it is omitted. This is\ncircular: `Object` includes `DSL`, `DSL` includes `UI`, and `UI` needs\n`Object`. Print `BasicObject` as the self type of `UI` too, in the same way as\nfor `DSL`, which `Object` includes directly.",
          "timestamp": "2026-12-30T23:22:29+09:00",
          "tree_id": "fba50f159e4a98a21a625e81c80caeec659a0dd3",
          "url": "https://github.com/ruby/typeprof/commit/b8bae34c5a9f32e3158a0c301087e1d895fb4811"
        },
        "date": 1798640673693,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cf86fb3b789fd72e5d83a3aff7c46e1721d27f26",
          "message": "Fix a crash on go to definition of attribute writers (#551)\n\nGo to definition on `name` in `user.name = \"Alice\"` raised a TypeError\nwhen the method was defined by `attr_accessor` or `attr_writer`.\n\nTo find where to jump, `mname_code_range` looks up the method name in the\narguments of `attr_accessor`. A writer is called `:name=`, but the argument\nis `:name`, so the lookup returned nil. Remove the trailing `=` from the\nmethod name before the lookup.",
          "timestamp": "2026-12-31T09:55:27+09:00",
          "tree_id": "4d849472b4a7b5704113e8191f2f4f8c003a1e65",
          "url": "https://github.com/ruby/typeprof/commit/cf86fb3b789fd72e5d83a3aff7c46e1721d27f26"
        },
        "date": 1798678668080,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1f572c39aefd837924524e1d4322422175ca3f14",
          "message": "Fix undefined method for `alias` in `class << self` (#552)\n\n`User.lookup` was reported as an undefined method:\n\n    class User\n      class << self\n        def find = new\n        alias lookup find\n      end\n    end\n    User.lookup\n\n`alias` always defined an instance method, so `lookup` was missing in the\nsingleton methods. Define a singleton method in `class << self`, in the same\nway as `def` and `attr_reader`.",
          "timestamp": "2026-12-31T10:21:25+09:00",
          "tree_id": "403eb92e677268537c69705bc3b51bdfa0d2a723",
          "url": "https://github.com/ruby/typeprof/commit/1f572c39aefd837924524e1d4322422175ca3f14"
        },
        "date": 1798680203911,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "84392561a62f01e05a863abcb10af76436c9f913",
          "message": "Output methods defined by `alias` (#553)\n\nA method defined by `alias` was missing in the output:\n\n    class C\n      def hello = \"hi\"\n      alias greet hello\n    end\n\nPrint `alias greet hello`, the same form as in RBS.\n\nThe following aliases are still not printed, because RBS does not allow them:\n\n* An alias of a method that is not in the output, such as one defined by\n  `define_method`.\n* An alias with the same name as another method or alias.\n* An alias of an `Object` method in a module that is included in `Object`.\n  Such a module is printed with `: BasicObject`, so RBS cannot find the\n  original method.\n\nThe cases where a method is lost are added to scenario/known-issues.",
          "timestamp": "2026-12-31T10:57:57+09:00",
          "tree_id": "c7bc5d55ba92003e5bc7ca9961199ead1aaa2a64",
          "url": "https://github.com/ruby/typeprof/commit/84392561a62f01e05a863abcb10af76436c9f913"
        },
        "date": 1798682416575,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8534edd145c24aebb2118e527e75ac17676a3aca",
          "message": "Support attribute methods in `module_function :foo` (#554)\n\nTypeProf reported `Renderer.debug = true` and `Renderer.debug` in the\nfollowing code as undefined methods, because only `def` looked up the\nnames given to `module_function`.\n\n    module Renderer\n      attr_accessor :debug\n      module_function :debug, :debug=\n    end\n\n    Renderer.debug = true\n    Renderer.debug\n\nLook them up in `attr_reader`, `attr_writer` and `attr_accessor` too, and\ndefine a singleton method for each name. The reader and the writer are\nchecked separately, because `module_function :debug` does not make\n`debug=` a singleton method.\n\nThe singleton methods use the instance variable of the module itself,\nlike `attr_accessor` in `class << self`.",
          "timestamp": "2026-12-31T11:04:26+09:00",
          "tree_id": "e7cd0f3b41cc1acb002ded32ffe988843856121d",
          "url": "https://github.com/ruby/typeprof/commit/8534edd145c24aebb2118e527e75ac17676a3aca"
        },
        "date": 1798682777959,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3ddf7b7f22887f5f908ab70ab7f442ea9f620f86",
          "message": "Support `prepend` in Ruby code (#555)\n\n`prepend` was supported only in RBS, so `C.new.hello` was reported as an\nundefined method:\n\n    module M\n      def hello = :module\n    end\n    class C\n      prepend M\n    end\n    C.new.hello\n\nHandle it in the same way as `include`. Unlike `include`, the order matters,\nbecause only the first method found is used.\n\nA module prepended to `Kernel` needs `: BasicObject` in the output. Without\nit, RBS assumes `Object`, which is circular because `Object` includes\n`Kernel`.\n\n`super` in a prepended module and `prepend` in `class << self` are not\nsupported yet.",
          "timestamp": "2026-12-31T11:36:36+09:00",
          "tree_id": "ad1a7d2938fa7931fc0ba585def5a673f98bc601",
          "url": "https://github.com/ruby/typeprof/commit/3ddf7b7f22887f5f908ab70ab7f442ea9f620f86"
        },
        "date": 1798684764906,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "24058e1c8c4a6ffcae99770be9daf3e0fda405bf",
          "message": "Merge duplicate method definitions in the output (#556)\n\n* Merge duplicate method definitions in the output\n\nA method defined more than once was printed once per definition, which is\ninvalid RBS:\n\n    class Terminal\n      if ENV[\"NO_COLOR\"]\n        def color(code) = nil\n      else\n        def color(code) = \"\\e[#{ code }m\"\n      end\n    end\n    Terminal.new.color(31)\n\n    class Terminal\n      def color: (Integer) -> nil\n      def color: (Integer) -> String\n    end\n\nPrint one `def` instead:\n\n    def color: (Integer) -> String?\n\nAll definitions are used, not only the last one, because which one runs\ndepends on the condition. The return type of a method call is already\ninferred from all of them.\n\nIf the argument and block types are the same, the return types are combined.\nThey are not printed as overloads, because a type checker may ignore the\nsecond one. Otherwise, the definitions are printed as overloads.\n\nThe definitions can also be in different files, for example when a library\nloads one of them for each platform. The `def` is printed only in the first\nfile that TypeProf analyzed.\n\n* Merge duplicate methods of Struct.new and Data.define\n\nThe methods generated by `Struct.new` were printed twice when the same\nconstant was assigned twice, as in the following test files:\n\n    # test/title_test.rb\n    Album = Struct.new(:title)\n\n    # test/year_test.rb\n    Album = Struct.new(:title, :year)\n\nMerge them in the same way as `def`. This also applies to `Data.define`.\n\n`def self.[]`, which is for `Album[\"Blue\"]`, needs its own code. TypeProf has\nno method definition for it, and printed it for each `Struct.new`. Print it\nonly for the first one, with the arguments of the merged `initialize`.",
          "timestamp": "2026-12-31T14:25:24+09:00",
          "tree_id": "e186fd62e4c20ee68114aa4581c89b5b13b59e7e",
          "url": "https://github.com/ruby/typeprof/commit/24058e1c8c4a6ffcae99770be9daf3e0fda405bf"
        },
        "date": 1798694865299,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "44a10d76012451525f6cd44252bdeae5d9b38ba0",
          "message": "Merge constants assigned in multiple files in the output (#557)\n\nA constant assigned in more than one file was printed once per file:\n\n    # terminal/plain.rb\n    class Terminal\n      COLUMNS = nil\n    end\n\n    # terminal/tty.rb\n    class Terminal\n      COLUMNS = `tput cols`.to_i\n    end\n\nThis happens when a library loads one of the files for each platform, or when\neach test file defines the constants it uses. RBS rejects a constant declared\ntwice, even in different files, and then none of the output can be loaded.\n\nPrint the declaration only in the first file that TypeProf analyzed, as for\nmethods defined in multiple files. The type does not change, because it was\nalready the union of the assignments in all files.",
          "timestamp": "2026-12-31T15:15:00+09:00",
          "tree_id": "59babd51f6434eff61c54db396b58661e429942a",
          "url": "https://github.com/ruby/typeprof/commit/44a10d76012451525f6cd44252bdeae5d9b38ba0"
        },
        "date": 1798697838277,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "401eb2ac0f1bffd1aa9d7766ce40e240ac270eea",
          "message": "Output `::` for names shadowed by an inner class or module (#558)\n\nIn the following output, `Array[String]` means `Types::Array`, because RBS\nlooks up a name from the innermost class or module:\n\n    module Types\n      class Array\n      end\n      class Tuple\n        def names: -> Array[String]\n      end\n    end\n\nThe output is invalid, or refers to a wrong class without any error.\n\nOutput `::Array[String]` in this case. Other names are still output without\n`::` to keep the output short.\n\n`show` is called recursively from many places, so a fiber-local variable is\nused to know where a name is output. It is set only in `dump_declarations`,\nso hovers and diagnostics do not change.",
          "timestamp": "2026-12-31T16:29:07+09:00",
          "tree_id": "5c1df9077792416dfbccdc83a0ff1b418904080a",
          "url": "https://github.com/ruby/typeprof/commit/401eb2ac0f1bffd1aa9d7766ce40e240ac270eea"
        },
        "date": 1798702278496,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "25601b5309695fdcfcf5d2f625476a260d174970",
          "message": "Fix exponential time to show nested types (#559)\n\nThe output never finished for a small recursive descent parser, because each\nmethod returns an array that contains the result of the next one twice:\n\n    def parse_or\n      left = parse_and\n      left = [left, \"||\", parse_and] while accept(\"||\")\n      left\n    end\n\n`Vertex#show` showed the same vertex again for each place it appeared in.\n\nReuse the results during a call. The result for a recursive type depended on\nwhere `show` started, because it stopped at the first vertex that appeared\nagain. Such a result cannot be reused, so types that contain each other are\nnow always `untyped` in each other, though this shows less of them.",
          "timestamp": "2026-12-31T17:57:50+09:00",
          "tree_id": "0bac3f89f238ef53137e58a71c4f5cdb3ec867eb",
          "url": "https://github.com/ruby/typeprof/commit/25601b5309695fdcfcf5d2f625476a260d174970"
        },
        "date": 1798707611660,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fde68ddfac89107cc8009405d392e5abf78a9728",
          "message": "Fix outdated types in diagnostic messages (#560)\n\nThe message for this code was `undefined method: []#lenght`, though `@items`\nis `Array[String]`:\n\n    class Cart\n      def initialize\n        @items = []\n      end\n\n      def add(name)\n        @items << name\n      end\n\n      def size\n        @items.lenght # typo\n      end\n    end\n\n    Cart.new.add(\"apple\")\n\nThe message was built when `@items.lenght` was analyzed, and the array was\nstill empty then. Adding an element does not analyze the call again, because\nthe receiver is still the same array.\n\nBuild the message when it is output, because all types are known by then.\nThis also saves time, because messages are output only with `--show-errors`.",
          "timestamp": "2026-12-31T18:15:41+09:00",
          "tree_id": "8963f59cdda10b6292c1e4f5422699d2b3d2767d",
          "url": "https://github.com/ruby/typeprof/commit/fde68ddfac89107cc8009405d392e5abf78a9728"
        },
        "date": 1798708663546,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0d84fdaa2992b668843c480ebca4eb32f13bce39",
          "message": "Fix type check of non-tuple values for tuple types (#561)\n\nWhen the expected type is a tuple such as `[Integer, Integer]`, a value\nthat is not a tuple was itself compared with each element type. So `100`\nwas accepted, and `Array[Integer]` was reported.\n\nIt also raised a SystemStackError when `nil` was passed to a recursive\ntype alias such as `type context = [context, String] | nil`, because\n`nil` was compared with `context` again.\n\nThe length of `Array[T]` is unknown, so accept any length. Otherwise,\ncorrect code such as `size.split(\"x\").map { |s| Integer(s) }` would be\nreported.",
          "timestamp": "2027-01-02T12:37:36+09:00",
          "tree_id": "f343500550c6a6e27b69007a9a427d0c1fab53a5",
          "url": "https://github.com/ruby/typeprof/commit/0d84fdaa2992b668843c480ebca4eb32f13bce39"
        },
        "date": 1798861181247,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "de38de140c5f41a21c51f295b4242f8c246046d6",
          "message": "Fix SystemStackError on type check of recursive type aliases (#562)\n\nBuilding a nested array in a loop and passing it to a recursive type\nalias raised a SystemStackError:\n\n    # type context = [context, String] | nil\n    context = nil\n    names.each { |name| context = [context, name] }\n    resolve(context)\n\nTypeProf infers one type for all assignments to the variable `context`.\nThe type contains itself, so its type check never ended.\n\nAssume a match when the check comes back to the same alias and vertex.\nThe other elements are still checked.",
          "timestamp": "2027-01-02T12:53:52+09:00",
          "tree_id": "9d7afd4ac2725961647c2a630cb0352b7d32887e",
          "url": "https://github.com/ruby/typeprof/commit/de38de140c5f41a21c51f295b4242f8c246046d6"
        },
        "date": 1798862168369,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "491470e2acec683832e56122471c97b7b8992e89",
          "message": "Do not output methods and constants declared in the core RBS (#563)\n\nRuby code can redefine a method that the core RBS declares:\n\n    module Kernel\n      alias original_require require\n\n      def require(path)\n        original_require(path)\n      end\n    end\n\nTypeProf generated invalid RBS for this code, because the output had\n`def require: (String) -> bool`. RBS does not allow a method to be declared\ntwice, even in a reopened module.\n\nSkip such methods in the output. Constants such as `RUBY_ENGINE` and the\ndeclarations in the RBS collection had the same problem.",
          "timestamp": "2027-01-02T14:51:19+09:00",
          "tree_id": "c3bfeb7d217e25aa22b16e68acd314a5c2f04beb",
          "url": "https://github.com/ruby/typeprof/commit/491470e2acec683832e56122471c97b7b8992e89"
        },
        "date": 1798869200603,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6e160c7dd2c0bceeeea961ae13a5d85f1b35007b",
          "message": "Fix `is_a?` narrowing of variables assigned literals (#564)\n\n`String` remained in the type of `paths` after this code:\n\n    paths = with_test ? [\"lib\", \"test\"] : \"lib\"\n    paths = [paths] if paths.is_a?(String)\n\nA literal already has its type when `IsAFilter` is created, so `add_edge`\nruns the filter immediately. `@neg` was not set yet at that point, and the\nfilter accepted all types. Set `@neg` first.\n\n`when Const` and `in Const => var` had the same problem.",
          "timestamp": "2027-01-02T16:05:36+09:00",
          "tree_id": "1e980a02fb92d695424c9d8257faa4b57f1ae893",
          "url": "https://github.com/ruby/typeprof/commit/6e160c7dd2c0bceeeea961ae13a5d85f1b35007b"
        },
        "date": 1798873661471,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1f5a6e9df545f12778e4ba54f5c82b9f66b013b3",
          "message": "Narrow types by `kind_of?` (#565)\n\n`kind_of?` is the same method as `is_a?`, but only `is_a?` narrowed the\ntype of a variable. In the following code, `join` was reported as undefined\nfor String, and the type of the expression included the array:\n\n    # value: String | [String, String]\n    value.kind_of?(Array) ? value.join(\", \") : value",
          "timestamp": "2027-01-02T16:31:41+09:00",
          "tree_id": "a2a3a7a7ff431bc94b73f3fbe9c7aa43fcd02078",
          "url": "https://github.com/ruby/typeprof/commit/1f5a6e9df545f12778e4ba54f5c82b9f66b013b3"
        },
        "date": 1798875228967,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sinsoku.listy@gmail.com",
            "name": "Takumi Shotoku",
            "username": "sinsoku"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "01e5d7c10da811978024727dd06203f080aa1309",
          "message": "Fix the order of `include` and `extend` (#566)\n\nIf modules define the same method or constant, Ruby gives priority to the\nlast `include`. TypeProf searched from the first one, so `LEVEL` here was\ninferred as `Caching::LEVEL`:\n\n    class Client\n      include Caching\n      include Logging\n      def level = LEVEL\n    end\n\nThe output RBS could also give priority to a different module from Ruby.\n`include A, B` gives priority to `A`, but it was output as `include A` and\n`include B`. Separate lines were output in the order the modules were\nresolved, which depends on the order of files.\n\nUse the same order as `prepend`.",
          "timestamp": "2027-01-03T01:16:11+09:00",
          "tree_id": "e017078758a3c855e4e8a944a81e73c92061dcae",
          "url": "https://github.com/ruby/typeprof/commit/01e5d7c10da811978024727dd06203f080aa1309"
        },
        "date": 1798906732102,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "typeprof",
            "value": 82.81,
            "unit": "%"
          },
          {
            "name": "optcarrot",
            "value": 88.19,
            "unit": "%"
          },
          {
            "name": "rubygems.org",
            "value": 36.49,
            "unit": "%"
          },
          {
            "name": "redmine",
            "value": 47.83,
            "unit": "%"
          }
        ]
      }
    ]
  }
}