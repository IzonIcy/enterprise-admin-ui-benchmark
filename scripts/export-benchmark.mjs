// Redaction for generated pages. claude -p sees the account and the machine, and a page may copy the account's email,
// the user name or a home-folder path into its mock data. bench.mjs redacts those strings before a page is audited,
// screenshotted or published. The strings are read on this machine at run time; none is stored in this file.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

function gitEmail() {
  try {
    return execFileSync('git', ['config', '--global', 'user.email'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return '';
  }
}

function claudeAccountEmail() {
  try {
    const config = JSON.parse(fs.readFileSync(path.join(os.homedir(), '.claude.json'), 'utf8'));
    return config?.oauthAccount?.emailAddress || '';
  } catch {
    return '';
  }
}

// [string, replacement] pairs, longest first so a home path is replaced before the user name inside it.
export function redactList() {
  const home = os.homedir();
  const user = os.userInfo().username;
  const emails = [claudeAccountEmail(), gitEmail()];
  const pairs = [
    [home, '<home>'],
    [home.split(path.sep).join('/'), '<home>'],
    ...emails.map((e) => [e, 'user@example.com']),
    // A page may also build a user name, or an address at another domain, from the email's local part.
    ...emails.map((e) => [e.split('@')[0], 'user']),
    ...String(process.env.BENCH_REDACT || '').split(',').map((s) => [s.trim(), s.includes('@') ? 'user@example.com' : 'redacted']),
    [user, 'user'],
  ];
  return pairs
    .filter(([s]) => s && s.length >= 4 && !(s.includes('@') && !EMAIL.test(s) && !s.includes(path.sep)))
    .sort((a, b) => b[0].length - a[0].length);
}

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export function redact(text, list = redactList()) {
  let out = text;
  for (const [s, replacement] of list) out = out.replace(new RegExp(escape(s), 'gi'), replacement);
  return out;
}
