---
name: customer-inquiry
description: "Process new customer inquiries, categorize sentiment, and draft responses."
triggers: ["inquiry", "question", "support", "help"]
---

# Customer Inquiry Handling

## Standard Operating Procedure

1. **Information Extraction**:
   - Extract the Customer Name, Email, and the core intent of their message.
   - Run a quick sentiment check (Positive, Neutral, Urgent/Negative).

2. **Categorization**:
   - If **Urgent/Negative**, flag the file in `/Needs_Action` with a `URGENT_` prefix and do not draft a reply autonomously. Just notify.
   - If **Pricing/Sales**, draft a reply using standard pricing details and place it in `/Pending_Approval`.
   - If **Technical Support**, search the local knowledge base or codebase for related terms before drafting a response.

3. **Response Drafting**:
   - All drafted replies MUST be placed in `/Pending_Approval`.
   - Ensure the tone is empathetic, professional, and directly answers their question.
   - Never finalize or send the message directly.

4. **Escalation**:
   - If the inquiry asks for something explicitly forbidden by the `Company_Handbook.md`, escalate to the Local Executive by placing a note in `/Pending_Approval`.
