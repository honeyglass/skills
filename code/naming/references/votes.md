---
reference:
  reads-in: 3 Research
  before: the first result that rests on votes
  return-to: 3 Research
---

# From votes to a result

Part of state 3 Research in `../SKILL.md`.

**A word wins with at least three votes and more than half of all votes.**
The threshold is the same for every row, so a tie is never a rename in one area and a keep in another.

## Who votes

- A project has one vote when it has the thing and a name for it, with a checked source.
- A project with two words for the thing votes for neither.
- A group of projects that copy each other has one vote, that of the project the others build on.
- A runtime and its own documentation are one project.

## When two names are the same word

- Equal without case, separators and a plural ending: `maxRetries`, `max-retries`, `max_retries`.
- A common short form and its long form: `ctx` and `context`.
- A name with another part is another word: `maxRedirects` and `redirects`.
- The winning word is written the way the project's language writes names.

A shared part, such as many names that end in `Error`, is a pattern and no winner. Put it into the
note, and into the additions to the naming rule in 7 Hand over.

## The result

| Votes | Result |
| :--- | :--- |
| the name of today wins | 'confirmed' |
| another word wins and is free where the name stands | 'rename' |
| another word wins, but it means another thing in the same object, answer or command line | 'conflict' |
| another word wins, but it carries another unit or more meaning than the thing has | 'undecided', with the word as candidate |
| projects have the thing, no word wins | 'undecided', with the strongest word as candidate |
| no project has the thing | 'no comparison' |

- A word the project already uses for the same thing is no conflict: taking it leaves one word less.
- A word that means another thing elsewhere in the package, among the globals of the platform or in
  a dependency is no conflict: name the place in 'Meets'. `status` of an answer is fine, although
  the browser has a global of that name.
- The other way round counts too: when most projects use the name of today for another thing, say so
  in the note, even where no word wins.
- The naming rule outranks the votes. Where both speak, its line decides and the votes go into the
  note.

Then return to state 3 Research.
