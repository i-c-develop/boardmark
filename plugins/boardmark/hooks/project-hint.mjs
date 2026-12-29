// Names the BoardMark project of this folder when a session opens. Reads one small local file; no network.
import { existsSync, readFileSync, statSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";

const PROJECT_KEY = /^[A-Z][A-Z0-9]{1,9}$/;
const MAX_BYTES = 4096;

/** The nearest .boardmark.json from `dir` up to the top of the repository. */
function findFile(dir) {
  for (;;) {
    const file = join(dir, ".boardmark.json");
    if (existsSync(file)) return file;
    const up = dirname(dir);
    if (up === dir || dir === homedir() || existsSync(join(dir, ".git"))) return null;
    dir = up;
  }
}

try {
  if (process.env.CLAUDE_PLUGIN_OPTION_PROJECT_HINT !== "false") {
    const { cwd } = JSON.parse(readFileSync(0, "utf8"));
    const file = findFile(cwd);
    const stat = file && statSync(file);
    const project = stat?.isFile() && stat.size <= MAX_BYTES ? JSON.parse(readFileSync(file, "utf8")).project : null;
    // Only a well-formed key is passed on: the file may come from a repository somebody else wrote.
    if (typeof project === "string" && PROJECT_KEY.test(project)) {
      const additionalContext =
        `This folder belongs to the BoardMark project ${project} (.boardmark.json). ` +
        `Before you work on it, call the BoardMark tool get_docs_context with project_key "${project}". ` +
        "If the BoardMark tools are missing, ask the user to run /mcp and sign in to boardmark.";
      console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: "SessionStart", additionalContext } }));
    }
  }
} catch {
  // A missing or broken file is no reason to disturb the session.
}
