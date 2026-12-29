---
description: Write a BoardMark hand-off so that another person or agent can continue this work.
argument-hint: "[card key] [who it is for]"
disable-model-invocation: true
---

Write a hand-off for the work of this session: $ARGUMENTS

1. Work out which project and cards this session worked on. Ask only if that is unclear.
2. Read each card with `get_issue`, so that the hand-off agrees with the board.
3. Call `create_doc` once with `kind: handoffs`, the card keys in `issues`, and a body with these headings:
   - **Done**: what is finished, with branch, merge request or file names
   - **Left to do**: the next steps, in order
   - **Not tested**: say plainly what nobody has checked yet
   - **Watch out for**: decisions made, and traps found
4. Give the user the hand-off's number and a two-line summary.

Write only what happened in this session or is on the board. Never put passwords, tokens or customer data in a hand-off. Do not move the cards; suggest a move if one makes sense.
