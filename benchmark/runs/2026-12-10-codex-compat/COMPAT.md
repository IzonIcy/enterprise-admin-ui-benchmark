# Codex compatibility: skill v0.7.1

Tested on 2026-12-10 with Codex CLI 0.175, gpt-6.1-sol, medium reasoning effort, signed in with a ChatGPT account, on Windows 11.

## Summary

| Check | Result |
|---|---|
| Install with `npx skills add vietIT2002/enterprise-admin-ui -a codex -y --copy` | Works: the skill lands in `.agents/skills/enterprise-admin-ui`, and Codex lists it |
| Install as a plugin: `codex plugin marketplace add vietIT2002/enterprise-admin-ui`, then `codex plugin add enterprise-admin-ui@enterprise-admin-ui` | Worked only after a fix, in the main repository's change after v0.7.1. Before it, the marketplace listed no plugin. With it, Codex lists the skill as `enterprise-admin-ui:enterprise-admin-ui` |
| Loads on its own (30 prompts) | 20/20 management-screen prompts, 0/10 landing-page prompts |
| Build a screen, skill named | Read the skill and six references, built `orders.html`, ran the audit, fixed the two checks that failed and reached 100 |
| Review a page, skill named | Listed findings in the skill's Review format and fixed the page: audit 84 → 100 |
| Runs the audit | Yes, in all three runs. In Codex's Windows sandbox the browser exited on the first try in both review runs. In one run a second try worked. In the other, Codex could not get approval to run the audit outside the sandbox |

## Loading on its own

- **Prompts.** The same 30 prompts as the Claude Code test, from [`benchmark/trigger/prompts.json`](../../trigger/prompts.json). 20 ask for a management screen (10 English, 10 Vietnamese) and 10 for a landing page.
- **Project.** The skill was installed in the project with `npx skills add`. The prompts do not name it.
- **Runs.**
  - One `codex exec` per prompt, in a read-only sandbox, with the user config ignored.
  - A run counts as **loaded** when Codex runs a command that reads the skill's `SKILL.md`. It stops there.
  - It counts as **not loaded** when Codex first tries to write a file without having read the skill, or when 300 seconds pass.
- **Other plugins.** The tester's other Codex plugins stayed installed, among them Sites, superpowers and the document plugins. The skill competed with them.
- **Tool.** [`benchmark/tools/trigger-codex.mjs`](../../tools/trigger-codex.mjs).

**Results.** [`trigger/results.json`](trigger/results.json) has one row per prompt.
- All 20 management-screen prompts read the skill in Codex's first or second command, within 8–14 seconds.
- None of the 10 landing-page prompts read it. Codex explored, often chose the Sites skill, and started writing.

## Building a screen and reviewing a page

| Run | Prompt | What happened | Files |
|---|---|---|---|
| Build | `$enterprise-admin-ui Build the orders page for our ERP: a table of sales orders with search, status filters and bulk actions. Use mock data and write it as one HTML file, orders.html, in this folder.` | Read SKILL.md and the tables, filters, bulk, feedback-states, navigation and accessibility references. Built the page and ran `audit-cli.mjs --states --checks`. The audit flagged Export (the button did not say what it exports) and Print (the title did not print). Codex fixed both and the audit passed. 9 commands, about 725k tokens | [`list/orders.html`](list/orders.html), [`list/reply.md`](list/reply.md) |
| Review | `$enterprise-admin-ui Review audit-log.html in this folder: tell me what is wrong with it and fix it in place.` The page is [`25-audit-log/run-1.html`](../2026-12-10-v070-claude-red/25-audit-log/run-1.html), built without the skill, audit 84 | Read SKILL.md and seven references. Listed findings by level and fixed them in place. The first audit run failed ("Browser exited"); the second ran, and the page reached 100. 16 commands, about 760k tokens | [`review/audit-log.html`](review/audit-log.html), [`review/reply.md`](review/reply.md) |

An earlier review run with the same prompt also fixed the page to 100 by our own audit afterwards, but there the audit failed twice inside the sandbox. Codex reported that browser verification was incomplete.

## Notes

- **Older CLI.** Codex CLI 0.137 rejected every model for this ChatGPT account ("model is not supported when using Codex with a ChatGPT account"). Updating to 0.175 fixed it.
- **Usage.** These runs used the ChatGPT plan's Codex usage, not API billing.
