---
reference:
  reads-in: 4 List, 5 Decide
  before: the first row of the list, and the first question to the person
  return-to: the state that read it
---

# The list and the questions

Part of states 4 List and 5 Decide in `../SKILL.md`.

**The person reads the proposals first and the confirmed names last.**

## The list

One Markdown file in the working folder, `names.md`. The file opens with the number of rows per
result, from a command. Then the rows, in this order, each part under its own heading:

1. Groups: a decision that spans several rows, in one sentence, with what follows from a yes. Its
   rows stand here and in no other part.
2. 'rename', then 'conflict', then the 'follows' rows of each.
3. 'undecided' with a candidate.
4. 'confirmed', 'undecided' without a candidate, 'no comparison' and 'fixed', without a proposal.

Parts 1 to 3 have these columns:

`Name today | What it is | Result | Proposal | Why | Meets | Breaks | OK?`

- 'Why' gives the one reason that decides, short enough for a table cell, then its source: the line
  of the naming rule, the count in the project, the source of the runtime, the votes as a count such
  as '4 of 6' with the projects, or the person's answer. A second argument goes into the group.
- 'Meets' says where the project already has the proposed word or one close to it, or 'nothing'.
- 'Breaks' says whom the rename reaches: 'nobody', 'callers', 'stored data', or 'the shape of the
  interface' for a group of options or a changed unit.
- 'OK?' is empty. Only the person fills it.

Part 4 needs `Name today | What it is | Result | Why`.

## The questions

**One answer per decision, with the recommendation in the first line and again in the question.**

- Put rows that share a pattern and a recommendation into one group: one table, one yes. A real
  choice is a question of its own.
- Order the groups so that a yes frees the word the next group needs.
- Show a rename at one line copied from a file, old above new:

```diff
 // src/run.ts:14
-  return { out: text, code };
+  return { stdout: text, code };
```

- Say what more than the word changes: a group of options changes the shape of the interface, a unit
  changes the value an author writes, an option name reserves a field name.
- When the person does not follow, show a smaller form, one block per name, and no longer text.
- When the person dislikes a word that won, or one that no vote can replace, offer the alternatives
  at that one line, each with what it says and where it fails.

Record each answer in 'OK?' as given. When an answer names one of two words, say in the next message
what you understood.

A yes to several rows covers the rows it names, and no other.

Then return to the state that sent you here: 4 List or 5 Decide.
