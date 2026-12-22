# Sicherheit

skills folgt den gemeinsamen Regeln der Organisation honeyglass gegen Angriffe auf die
Lieferkette; sie stehen in
[der SECURITY.md von honeyglass/actions](https://github.com/honeyglass/actions/blob/main/SECURITY.de.md).

## Eine Schwachstelle melden

Öffne für eine Schwachstelle kein Issue. Melde sie vertraulich, über
[das Formular dieses Repositorys](https://github.com/honeyglass/skills/security/advisories/new).
Nur du und die Leute, die das Repository pflegen, sehen die Meldung, bis die Korrektur
veröffentlicht ist.

## Bevor du einen Skill installierst

Ein Skill ist ein Ordner mit Anweisungen, denen dein KI-Agent, etwa Claude Code, folgt. Keine
Prüfung in CI liest, was ein Skill deinem Agenten aufträgt, also lies jede Datei des Skill-Ordners,
bevor du ihn oder eine neue Version davon installierst.

Der Quickstart klont den neuesten Commit dieses Repositorys. Für einen festen Commit eines Skills
check diesen Commit aus, bevor du den Skill-Ordner kopierst.
