# BoardMark for Claude Code

Work on your [BoardMark](https://www.boardmark.ai) cards without leaving Claude Code. The plugin connects Claude to your board, adds six commands, and reminds Claude to keep the card up to date. Claude works with exactly the rights of your own BoardMark account.

> **Beta:** not fully tested yet, so you may meet bugs. Check important results yourself, and tell us about problems at support@boardmark.ai.

## Install

```
/plugin marketplace add i-c-develop/boardmark
/plugin install boardmark@boardmark-tools
```

Then run `/mcp`, pick `boardmark`, and sign in in your browser.

## Commands

| Command | What it does | What it writes |
|---|---|---|
| `/boardmark:start-card WEB-41` | Reads the card, its linked cards and hand-offs, then claims it | The card's status and what you are doing |
| `/boardmark:hand-off` | Sums up what is done, left and not tested | One hand-off in the project's docs |
| `/boardmark:standup` | Done, next and blocked, from the real board | Nothing |
| `/boardmark:release-check R-12` | What still blocks a release | Nothing |
| `/boardmark:test-results T-7` | Sends test results, after you have seen them | Results in the test run |
| `/boardmark:pull-docs WEB` | Copies a project's docs to a local folder or Obsidian vault | Files on your computer only |

## What Claude can change on your board

The commands above are the short way. The connection also gives Claude BoardMark's other tools, so you can ask for more in plain language. What they can do:

- **Create and update:** issues, comments, docs, sprints, releases, test results, links and attached files. They also move issues through your workflow and assign them.
- **Overwrite:** editing an issue, comment, doc or sprint replaces its text. Older versions stay in the history.
- **Delete:** an issue together with its subtasks (Claude cannot undo this), a file attached through this connection (gone for good), a comment (your own, or any if you are a project admin), and project docs (these can be restored).
- **Send:** comments, @mentions, assignments and status changes notify your teammates by email, and in the chat apps and webhooks your team has connected. Support cases and replies go to the BoardMark team.
- **Business documents:** in a sales deal, create a quotation, billing note or receipt as PDF. The PDF is attached to the deal and is not sent to the customer.

They cannot move money, publish on the public web, invite or remove people, change roles, access or your plan, or delete a project. Starting a sprint, shipping a release and approving a requirement stay with a person. Every change Claude makes is marked in the history as made by an AI agent.

## Tell Claude which project a folder is

Add a file named `.boardmark.json` to the folder:

```json
{ "project": "WEB" }
```

New sessions in that folder then know the project.

## What runs on your computer

Two small scripts, which you can read in `hooks/`. They need Node.js; without it they do nothing. On Windows they also need Git Bash.

- **When a session opens:** reads `.boardmark.json` and tells Claude the project key.
- **While you work:** notes which cards this session started and whether files changed since. When Claude finishes a turn with a card out of date, it is reminded once per session.

The scripts send nothing over the network. The notes hold card keys only, stay in the plugin's own data folder, and are removed after 30 days. Turn either one off in the plugin's settings.

What Claude reads and writes on your board goes to `https://mcp.boardmark.ai/mcp` after you sign in. See the [privacy policy](https://www.boardmark.ai/legal/privacy). You can end the access any time under **Signed-in apps** at https://app.boardmark.ai/agents.

## Help

support@boardmark.ai
