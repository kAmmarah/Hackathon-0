# Hackathon Demo Video Script (5-10 minutes)

## Intro (1 min)
- Introduce yourself and the project: A Personal AI Employee operating on a Local-First architecture spanning Bronze to Platinum tiers.
- Show the `AI_Employee_Vault` structure (Dashboard, Needs_Action, Approved, Done).

## Bronze Tier: Watchers in Action (2 mins)
- Explain the Perception Layer.
- **Action**: Drop `mock_invoice.txt` into the `/Inbox` folder.
- **Result**: Show how `watchdog_pm.py` and `filesystem_watcher.py` immediately move it to `/Needs_Action` as a formatted Markdown file for Claude.

## Silver Tier: The Reasoning Engine & HITL (2 mins)
- Explain the Reasoning Layer (Claude via `orchestrator.py` and `ralph_loop.sh`).
- Show the `whatsapp_watcher.py` logic and the generated `invoice-validation` Agent Skill (`SKILL.md`).
- **Action**: Show a mocked decision where Claude drafts an email using `email-mcp` and places it in `/Pending_Approval`.
- **Result**: Drag the file to `/Approved` to trigger the final execution (Human-in-the-Loop safety).

## Gold & Platinum Tier: Enterprise Integrations & Always-On Sync (2 mins)
- Open `mcp-servers/odoo-mcp/index.js` to showcase the custom JSON-RPC MCP server connecting Claude to Odoo Community 19 Accounting.
- Show the `ceo_audit.py` script and the generated `Monday Morning CEO Briefing.md`.
- Conclude with the Platinum Tier `vault_sync.sh` script, explaining how the Local Executive securely delegates tasks to an Always-On Cloud Watcher via Git State synchronization (without syncing `.env` files).

## Conclusion
- Emphasize the Local-First security, the Human-in-the-Loop sandbox, and the cost savings of a 168-hour/week Digital FTE.
