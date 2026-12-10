// Auto-load test for Codex: does `codex exec` read the skill's SKILL.md on its own for the 20 management-screen
// prompts, and leave it alone for the 10 landing-page prompts? Same prompts as benchmark/tools/trigger-run.mjs.
// Read-only sandbox, user config ignored. A run stops as soon as the skill is read (loaded), when Codex first tries to
// write a file before reading it (not loaded), or after the time limit (not loaded). The project folder holds the skill,
// for example from `npx skills add vietIT2002/enterprise-admin-ui -a codex --copy`.
// Usage: node benchmark/tools/trigger-codex.mjs <projectDir> <outDir> [--model gpt-6.1-sol] [--effort medium]
//        [--concurrency 3] [--timeout 300] [--only m01,l01]
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

const [dir, outDir, ...rest] = process.argv.slice(2);
const opt = (name, def) => { const i = rest.indexOf(name); return i >= 0 ? rest[i + 1] : def; };
const concurrency = Number(opt('--concurrency', 3));
const timeoutSec = Number(opt('--timeout', 300));
const only = opt('--only', null)?.split(',');
const model = opt('--model', 'gpt-6.1-sol');
const effort = opt('--effort', 'medium');
const { prompts } = JSON.parse(fs.readFileSync(path.join(ROOT, 'benchmark/trigger/prompts.json'), 'utf8'));
const npmRoot = process.env.APPDATA ? path.join(process.env.APPDATA, 'npm', 'node_modules') : '/usr/local/lib/node_modules';
const codexJs = path.join(npmRoot, '@openai', 'codex', 'bin', 'codex.js');
fs.mkdirSync(outDir, { recursive: true });

const WRITE = /New-Item|Set-Content|Out-File|Add-Content|Copy-Item|Move-Item|apply_patch|mkdir |WriteAllText|\bcat\s*>|\s>\s*['"]?[\w.\/-]+\.(html|css|js|tsx?|jsx|json|md)/i;
const readsSkill = (item) => item && item.type === 'command_execution' && /enterprise-admin-ui/i.test(item.command || '') && /SKILL\.md/i.test(item.command || '');

function runOne(p) {
  return new Promise((resolve) => {
    const args = [
      codexJs, 'exec', '--json', '--ignore-user-config', '--ephemeral', '--skip-git-repo-check',
      '-m', model, '-c', `model_reasoning_effort="${effort}"`,
      // --ignore-user-config also drops [windows] sandbox; without a sandbox every command is rejected.
      ...(process.platform === 'win32' ? ['-c', 'windows.sandbox="elevated"'] : []),
      '-s', 'read-only', '-C', dir, '-',
    ];
    const started = Date.now();
    const child = spawn(process.execPath, args, { cwd: dir, stdio: ['pipe', 'pipe', 'pipe'] });
    let out = '';
    let buf = '';
    let triggered = false;
    let commandsBefore = 0;
    let stoppedEarly = false;
    let writeFirst = false;
    const seen = new Set();
    child.stdout.on('data', (d) => {
      out += d;
      buf += d;
      let nl;
      while ((nl = buf.indexOf('\n')) >= 0) {
        const line = buf.slice(0, nl);
        buf = buf.slice(nl + 1);
        let e;
        try { e = JSON.parse(line); } catch { continue; }
        const item = e.item;
        if (!item || stoppedEarly) continue;
        // The agent starts building before reading the skill: it did not load it for this task.
        const writes = item.type === 'file_change' || (item.type === 'command_execution' && WRITE.test(item.command || ''));
        if (writes && !readsSkill(item)) {
          writeFirst = true;
          stoppedEarly = true;
          child.kill();
          continue;
        }
        if (item.type !== 'command_execution' || seen.has(item.id)) continue;
        seen.add(item.id);
        if (readsSkill(item)) {
          triggered = true;
          stoppedEarly = true;
          child.kill();
        } else commandsBefore++;
      }
    });
    const timer = setTimeout(() => child.kill(), timeoutSec * 1000);
    child.stdin.end(p.text);
    child.on('close', (code) => {
      clearTimeout(timer);
      fs.writeFileSync(path.join(outDir, `${p.id}.jsonl`), out);
      const seconds = Math.round((Date.now() - started) / 1000);
      resolve({ id: p.id, should: p.should, lang: p.lang, triggered, writeFirst, commandsBefore, stoppedEarly, timedOut: !stoppedEarly && seconds >= timeoutSec, code, seconds });
    });
  });
}

const jobs = prompts.filter((p) => !only || only.includes(p.id));
const rows = [];
let next = 0;
async function worker() {
  while (next < jobs.length) {
    const p = jobs[next++];
    const r = await runOne(p);
    rows.push(r);
    console.log(`${r.id} ${r.should ? 'mgmt' : 'land'} triggered=${r.triggered} commandsBefore=${r.commandsBefore}${r.writeFirst ? ' writeFirst' : ''} ${r.seconds}s${r.timedOut ? ' TIMEOUT' : ''}`);
  }
}
await Promise.all(Array.from({ length: concurrency }, worker));
rows.sort((a, b) => a.id.localeCompare(b.id));
const g = (should) => { const s = rows.filter((r) => r.should === should); return { hit: s.filter((r) => r.triggered).length, n: s.length }; };
const summary = { management: g(true), landing: g(false) };
fs.writeFileSync(path.join(outDir, 'results.json'), JSON.stringify({ rows, summary }, null, 2) + '\n');
console.log(JSON.stringify(summary));
