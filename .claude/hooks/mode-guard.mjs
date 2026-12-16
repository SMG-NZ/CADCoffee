// Runs before every file edit (see .claude/settings.json).
// In guided mode it hands the edit to the ticket guard, which stops Claude changing someone else's file.
// In basic mode (WORKFLOW.md says "Mode: basic") it lets every edit through.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
let first = '';
try { first = fs.readFileSync(path.join(root, 'WORKFLOW.md'), 'utf8').split(/\r?\n/)[0]; } catch {}
if (/^\s*mode:\s*basic\b/i.test(first)) process.exit(0);

const input = fs.readFileSync(0);
const r = spawnSync(process.execPath, [path.join(root, '.claude/skills/app-build/tickets.mjs'), 'guard'], { input, stdio: ['pipe', 'inherit', 'inherit'] });
process.exit(r.status ?? 0);
