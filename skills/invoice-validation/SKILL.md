---
name: invoice-validation
description: "Validate incoming invoices and prep for accounting."
triggers: ["invoice", "payment", "receipt"]
---

# Invoice Validation Skill

## Standard Operating Procedure

1. Extract the **Vendor Name**, **Amount**, and **Date** from the provided document.
2. Check the `AI_Employee_Vault/Accounting/Rates.md` (if exists) or verify it against the standard limits.
3. If it looks correct, create an approval request in `AI_Employee_Vault/Pending_Approval/`.
4. If it looks incorrect, flag it by writing to `AI_Employee_Vault/Needs_Action/FLAGGED_invoice.md`.

## Tools
- Use the File System tools to read/write Vault files.
- Remember: NEVER issue payments directly. Always use the `/Pending_Approval` workflow.
