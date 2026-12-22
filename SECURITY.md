# Security

skills follows the shared rules of the organization honeyglass against supply chain attacks; they
stand in [honeyglass/actions' SECURITY.md](https://github.com/honeyglass/actions/blob/main/SECURITY.md).

## Report a vulnerability

Do not open an issue for a vulnerability. Report it in private, through
[the form of this repository](https://github.com/honeyglass/skills/security/advisories/new).
Only you and the people who maintain the repository see the report until the fix is published.

## Before you install a skill

A skill is a folder of instructions that your AI agent, such as Claude Code, follows. No check in
CI reads what a skill tells your agent, so read every file of the skill folder before you install
it or a new version of it.

The quickstart clones the newest commit of this repository. For a fixed commit of a skill, check out
that commit before you copy the skill folder.
