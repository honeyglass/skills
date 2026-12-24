# TODO

Open work on the skills of honeyglass and their package @honeyglass/skills.
<!-- last item number: 15 -->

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
      Plan: 'https://github.com/honeyglass/adx/blob/62c6d64/design/concurrency.md'
      'adx/cli/references/design.md', 'https://github.com/honeyglass/adx/tree/62c6d64/design/adx-write'
- [ ] #13 Bring `adx/cli/references/rules.md` onto the renamed adx, in its own pull request: rule 1 says `--input` for `--json`, rule 15 says the action of a refusal for its kind ("lists its actions", "names its action"), the hints follow adx's new hints, and the status `failed` follows; adx README.md :157, :159 and :161 follow this text (adx TODO #43) (theme 7.3 of the rename, 2026-12-07) (added 2026-12-08)
      'adx/cli/references/rules.md'
- [ ] #15 Let rule 2, Schema at runtime, cover the answer too, once adx TODO #60 gives every answer a schema: the line of the table reads "prints every command, the exact input each one accepts and the form of the answer each one gives" (the person, 2026-12-15), its probe also reads one field of an answer from the schema, calls the command and compares, it is met when every answer fits the schema the tool prints for it, and its strong form holds for both: the printed schema is the object the tool checks its input and its answer against; no 17th rule, since the schema at runtime stays one rule; the line of rule 2 in the README of adx follows in adx #60 (added 2026-12-15)
      after:adx#60
      'adx/cli/references/rules.md'

## Docs
