# TODO

Open work on the skills of honeyglass and their package @honeyglass/skills.
<!-- last item number: 13 -->

## Next

## Package

- [ ] #1 Publish @honeyglass/skills on npm: drop "private", add version, files ["adx"], repository and publishConfig to package.json, a test that pins the files of the tarball, and a release workflow that publishes from a tag through npm's trusted publishing with id-token: write on that job only and no secret; the first publish waits for the person's word (added 2026-11-19)
      'package.json', '.github/workflows/'

## adx

- [ ] #2 Settle how adx-cli points to the refusal library of @honeyglass/utils, and to rules a project or the user's agent setup may override, such as error formats or retry bounds, without depending on either: the kinds become an open set with a floor of fix, retry, ask and bug, a project rule that adds a kind or a bound is followed and named in its design line, one that takes away what a probe needs goes to STOP, and the README names @honeyglass/utils as one implementation (added 2026-11-19, from oriko's #18)
      'adx/cli/SKILL.md', 'adx/cli/references/design.md', 'adx/cli/references/rules.md', 'adx/cli/references/agent-skill.md'
- [ ] #3 Work out how best to build an MCP extension as a wrapper around an ADX tool, such as adx/mcp beside adx/cli; start only once #2 is fully done (added 2026-11-19, from oriko's #19)
      after:#2
- [ ] #8 Work out a base CLI that adx-cli brings along, which a tool built with the skill extends: it fixes the ADX principles in code, such as the strict parser, one JSON answer, refusals with a kind and exit codes 0, 1 and 2, dry runs, the schema command and answers the caller can cut to named fields (rule 16), so they hold by construction and can be checked deterministically instead of by an agent probing each tool; weigh it against the refusal library of #2 (added 2026-11-19)
      'package.json', 'adx/'
- [ ] #12 Build the lock for parallel writes in the base CLI of #8, which the data folder's question 3 deferred: a short kernel lock per root around the check and the rename only, a SHA-256 check against the state that plan saw (CHANGED_SINCE_PLAN, kind retry), files.update(file, limit, old => next) computed again under the lock, and several files all or nothing with a journal; settle the 7 open questions of concurrency.md, and change design.md where a failed rename "names what is already written" into a rollback; then let a fresh Fable subagent (high) review the result, given concurrency.md and the prototype only, not our conclusions; measured so far on macOS: 20 processes at once lost 0 of 2,000 lines (1,702 without the guard); Windows, Linux and network drives are untested (added 2026-11-20)
      after:#8
      Plan: 'https://github.com/honeyglass/adx/blob/main/design/concurrency.md'
      'adx/cli/references/design.md', 'https://github.com/honeyglass/adx/tree/main/design/adx-write'
- [ ] #13 Bring `adx/cli/references/rules.md` onto the renamed adx, in its own pull request: rule 1 says `--input` for `--json`, rule 15 says the action of a refusal for its kind ("lists its actions", "names its action"), the hints follow adx's new hints, and the status `failed` follows; adx README.md :157, :159 and :161 follow this text (adx TODO #43) (theme 7.3 of the rename, 2026-12-07) (added 2026-12-08)
      'adx/cli/references/rules.md'
- [x] #11 Add rule 16 "Context discipline" to adx-cli: a command answers only what its caller needs, since every character of an answer fills the agent's context; a large answer, such as a list or a whole document, comes first as a short outline, and the caller names the fields or the one item it wants in full; the probe checks that a large answer can be cut to the named fields and keeps each of them whole; name it in rules.md with its probe, in design.md beside the answer shape, in the README's table of rules and wherever the skill counts 15 rules; the base CLI builds it in as part of #8 (added 2026-11-20, from the older skill adx-cli-design, done 2026-11-20)
      'adx/cli/SKILL.md', 'adx/cli/README.md', 'adx/cli/references/rules.md', 'adx/cli/references/design.md'

## Docs

- [x] #9 Build a skill that writes a README in the style of oriko's: a centred header with the tagline, links and badges, a light and a dark icon before each section heading, and the sections What is it, Quickstart, Principles, Docs, Roadmap, Development and License; a repository that holds several skills or packages gets a short overview that names each one in a line and links to its own README (added 2026-11-19, done 2026-11-19)
      'docs/readme/'
- [x] #10 Rewrite the README of this repository with the skill of #9: icons before the headings, text for every skill instead of adx-cli alone, and in each skill's README its install line, such as 'npx skills add https://github.com/honeyglass/skills --skill adx-cli' (added 2026-11-19, done 2026-11-19)
      after:#9
      'README.md', 'adx/cli/README.md'
