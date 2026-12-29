---
description: Check whether a BoardMark release is ready. Cards not finished, open bugs, and deployment steps still to do. Use when the user asks if a release is ready to ship or what blocks it.
argument-hint: "[release, for example R-12]"
---

Check the release: $ARGUMENTS

1. With no release given, call `list_releases`. Take the only planned one, or ask which.
2. Call `get_release`. Use its status, checks, counts and gate exactly as returned; never work out numbers yourself.
3. Call `search_issues` with that `release` for the cards in it, so that you can name every card that is not finished and every bug that is still open.
4. Start with one line: ready, or not ready and the main reason. Then list, with card keys:
   - cards not finished
   - open bugs, worst first
   - deployment steps still to do
   - what the release says it cannot tell you, such as gate items you may not see

This check writes nothing. Approving the gate, locking the scope and shipping are done by people in BoardMark.
