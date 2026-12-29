# BoardMark for AI agents

Connect your AI agent to [BoardMark](https://www.boardmark.ai), the issue board where every issue, comment, sprint and project doc is a markdown file. The agent works with exactly the rights of your BoardMark account.

This repository holds the configuration that points your client at BoardMark's hosted MCP server, `https://mcp.boardmark.ai/mcp` (Streamable HTTP, OAuth 2.1 sign-in), and the BoardMark plugin for Claude Code. The source code of BoardMark itself does not live here.

## Claude Code (plugin, beta)

```
/plugin marketplace add i-c-develop/boardmark
/plugin install boardmark@boardmark-tools
```

Then run `/mcp`, pick `boardmark` and sign in in your browser. One install brings the connection, six commands (`/boardmark:start-card`, `hand-off`, `standup`, `release-check`, `test-results`, `pull-docs`) and two hooks that run on your computer only and send nothing. What each one does and how to turn a hook off: [plugins/boardmark](plugins/boardmark/README.md).

Beta: not fully tested yet, so you may meet bugs. Tell us at support@boardmark.ai.

## Gemini CLI

```bash
gemini extensions install https://github.com/i-c-develop/boardmark
```

Then run `/mcp auth boardmark` inside Gemini CLI and finish the sign-in in your browser.

## Cursor

Install **BoardMark** from the Cursor Marketplace, or add this to `~/.cursor/mcp.json`:

```json
{"mcpServers":{"boardmark":{"url":"https://mcp.boardmark.ai/mcp"}}}
```

Cursor offers the OAuth sign-in when you first use a BoardMark tool.

## Cline

Create a personal access token at https://app.boardmark.ai/agents, then add to Cline's MCP settings:

```json
{"mcpServers":{"boardmark":{"type":"streamableHttp","url":"https://mcp.boardmark.ai/mcp","headers":{"Authorization":"Bearer <token>"}}}}
```

Step by step for agents: [llms-install.md](llms-install.md).

## Other clients

Claude, ChatGPT, Codex, VS Code, Windsurf, Zed, Cline and more: see the step-by-step guide at https://mcp.boardmark.ai/connect.md.

## What the agent can do

- Search, read, create and update issues (type, priority, assignee, points, labels, custom fields, links)
- Move issues through the workflow, with role lanes that warn when an agent steps outside its role
- Plan Scrum sprints and read the burndown
- Comment, reply, @mention teammates and attach files
- Read and keep project docs current: brief, working notes, handoffs

You choose the company (and optionally a role) when you sign in, and can revoke access any time under **Signed-in apps** at https://app.boardmark.ai/agents. Every change an agent makes is recorded as made by an AI agent.

## Support

support@boardmark.ai · [Privacy](https://www.boardmark.ai/legal/privacy) · [Terms](https://www.boardmark.ai/legal/terms)
