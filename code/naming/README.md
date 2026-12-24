# code-naming

code-naming is a skill for Claude Code that reviews the names an existing project already has and
gives you one list: what each name means, whether it stays, and the better word with its source.
You answer the rows, and the skill renames what you accept.

This README is for people. Claude Code reads [SKILL.md](SKILL.md) and the files in
[references/](references/).

## Install

```bash
git clone https://github.com/honeyglass/skills.git
mkdir -p ~/.claude/skills/code-naming
cp -R skills/code/naming/. ~/.claude/skills/code-naming/
```

## An example

| Name today | What it is | Result | Proposal | Why | OK? |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `out` | what the command printed | rename | `stdout` | the word of Node, Deno and Python | |
| `folder` | the place a file is written to | rename | `dir` | the project says `dir` for it in 14 other places | |
| `timeout` | the longest time a call may take | confirmed | | | |

## What it does

- **Your rule first**: you name the file that says how your project names things, and the skill
  checks every name against it. It keeps no copy, so a change to your rule counts in the next run.
- **Inside before outside**: it finds two words for one thing, and one word for two things, before
  it looks at any other project.
- **Evidence, not taste**: where your rule decides nothing, agents look up how well-known projects
  name the same thing, each with a source. A word wins with three votes and more than half.
- **You decide**: no name changes without your answer, and the research starts only after you
  approved the projects and the number of agents.
- **Your code stays with you**: the agents that search the web get the meaning of a name, never the
  code of your project.

## How a run goes

The skill settles the scope with you, lists every name, checks the names against your rule, asks
whether to research the rest, writes the list and takes your answers group by group. It then
searches once more, since an answer can create a new mismatch. On your word it renames one group at
a time and runs your checks after each. Nothing is committed unless you ask.

## Files

| Path | Holds |
| :--- | :--- |
| [SKILL.md](SKILL.md) | the flow of the skill itself, as a state machine |
| [references/inventory.md](references/inventory.md) | how every name is listed, and the brief for it |
| [references/uneven-names.md](references/uneven-names.md) | the search for two words for one thing, and one word for two |
| [references/research.md](references/research.md) | the comparison lists, the brief and the check of a report |
| [references/votes.md](references/votes.md) | when a word wins |
| [references/list.md](references/list.md) | the columns of the list, and how the questions are asked |

---

[← honeyglass skills](https://github.com/honeyglass/skills)
