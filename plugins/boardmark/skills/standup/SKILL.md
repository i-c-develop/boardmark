---
description: Prepare a stand-up from the real BoardMark board. What was done, what is next, what is blocked. Use when the user asks for a stand-up or daily summary of their cards.
argument-hint: "[project key]"
---

Prepare the user's stand-up: $ARGUMENTS

1. Use the project given, else this folder's project. With neither, cover every project in `list_my_issues`.
2. Read, and write nothing:
   - `search_issues` with `assignee: me` and `order: updated` for what moved since the last working day (on a Monday, since Friday)
   - `list_my_issues` for what is open
   - `get_issue` for the cards in progress, at most 10, to see what blocks them
   - `list_inbox` with `kind: ["mention", "reply"]` and `unread_only: true` for questions waiting for an answer; with one project, count only that project's
3. Answer in three short lists: **Done**, **Next**, **Blocked or waiting**. Give the card key and title on every line. Leave a list out when it is empty.

Report only what the board shows. If a card has not moved for days, say so. Do not count a card as done unless its status is.
