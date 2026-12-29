// Reminds Claude once per session to update a card it started, when files changed since the card's last update.
// State = one small file per started card in the plugin's own data folder: the name is the card key, the content
// "1" when files changed after the card's last update. Nothing else is stored and nothing is sent anywhere.
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ISSUE_KEY = /^[A-Z][A-Z0-9]{1,9}-[1-9][0-9]*$/;
const KEEP_MS = 30 * 24 * 60 * 60 * 1000;

const root = join(process.env.CLAUDE_PLUGIN_DATA ?? "", "sessions");

const cards = (dir) => (existsSync(dir) ? readdirSync(dir).filter((f) => ISSUE_KEY.test(f)) : []);

function pruneOldSessions() {
  if (!existsSync(root)) return;
  for (const name of readdirSync(root)) {
    const dir = join(root, name);
    if (Date.now() - statSync(dir).mtimeMs > KEEP_MS) rmSync(dir, { recursive: true, force: true });
  }
}

/** A BoardMark write: it starts a card, brings it up to date, or takes it off our hands. */
function onBoardMark(dir, tool, input) {
  if (tool === "create_doc") {
    if (input.kind === "handoffs") for (const key of input.issues ?? []) if (ISSUE_KEY.test(key)) rmSync(join(dir, key), { force: true });
    return;
  }
  const key = input.issue_key;
  // Other boards have tools with the same names; only BoardMark sends this pair.
  if (typeof key !== "string" || !ISSUE_KEY.test(key) || !key.startsWith(`${input.project_key}-`)) return;
  const file = join(dir, key);
  if (input.if_unassigned === true || input.working) {
    pruneOldSessions();
    mkdirSync(dir, { recursive: true });
    writeFileSync(file, "0");
  } else if (existsSync(file)) {
    if (input.status) rmSync(file);
    else writeFileSync(file, "0");
  }
}

function onStop(dir) {
  const waiting = cards(dir).filter((key) => readFileSync(join(dir, key), "utf8") === "1");
  const reminded = join(dir, "reminded");
  if (!waiting.length || existsSync(reminded)) return;
  writeFileSync(reminded, "");
  const reason =
    `BoardMark reminder (once per session): files changed since ${waiting.join(", ")} was last updated. ` +
    "If the work is finished or you are stopping here, update the card now: its status, or a short comment with what was done and what was not tested. " +
    "If you are only pausing or waiting for the user, change nothing and end your turn.";
  console.log(JSON.stringify({ decision: "block", reason }));
}

try {
  const event = JSON.parse(readFileSync(0, "utf8"));
  if (process.env.CLAUDE_PLUGIN_OPTION_CARD_REMINDER !== "false" && process.env.CLAUDE_PLUGIN_DATA && /^[\w-]+$/.test(event.session_id)) {
    const dir = join(root, event.session_id);
    if (event.hook_event_name === "Stop") {
      if (!event.stop_hook_active) onStop(dir);
    } else if (event.tool_name.startsWith("mcp__")) {
      onBoardMark(dir, event.tool_name.split("__").at(-1), event.tool_input ?? {});
    } else {
      for (const key of cards(dir)) writeFileSync(join(dir, key), "1");
    }
  }
} catch {
  // A reminder must never get in the way of the work.
}
