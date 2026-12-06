---
company: "Amani Dental"
role: "Software Engineering Intern"
where: "Health-tech startup, Los Angeles"
period: "Sep 2026 to present"
order: 1
summary: "LLM agents that call insurance and clinic tools through MCP, with 42% fewer tool-definition tokens for Google Workspace."
stack: "Python, TypeScript, MCP, BullMQ, OpenShell, OpenAI Decisions API, Typesense"
---

- Cut agent tool-definition tokens by 42% by replacing 15 Google Workspace tools with one skill that looks up schemas on demand through CLI commands covering 36 operations.
- Built checkpointed insurance eligibility workflows on BullMQ queues, where agents call MCP servers from an NVIDIA OpenShell sandbox within a 50-call tool budget per task.
- Connected the agent to the Stedi API through an MCP server, so front-desk staff check eligibility and claim status from chat instead of payer portals.
- Benchmarked a tool selector against the agent's own tool discovery on 50 prompts: 51% lower median discovery latency at 3.88 times the cost.
- Automated Google review invites, with validators that block non-compliant drafts and a human approving before sending.
- Developing lexical and semantic chat search in Typesense across about 2,000 conversations.
