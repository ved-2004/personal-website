---
title: "What RL changes: RLVR post-training for Text-to-SQL"
order: 1
tier: "featured"
selected: 1
period: "Jun 2026 to present"
role: "Independent research, solo. Working draft, November 2026."
short: "The same GRPO recipe raises Spider execution accuracy by 12.7 points at 1.5B and 2.6 points at 7B (Qwen2.5-Coder, test-suite evaluator)."
links: [{"label": "Code", "url": "https://github.com/ved-2004/RLVR-Text-to-SQL"}, {"label": "Report (PDF)", "url": "https://github.com/ved-2004/RLVR-Text-to-SQL/blob/main/report/main.pdf"}]
figure: {"caption": "Spider dev (1,034 questions). pass@1 is greedy decoding; pass@8 counts a question solved if any of 8 samples passes. Both use a set-based result check, looser than the execution accuracy evaluator.", "rows": [{"label": "1.5B base", "pass1": 56.6, "pass8": 75.3}, {"label": "1.5B GRPO", "pass1": 68.9, "pass8": 78.6}, {"label": "7B base", "pass1": 72.9, "pass8": 79.7}, {"label": "7B GRPO", "pass1": 75.5, "pass8": 81.6}]}
---

I trained Qwen2.5-Coder-Instruct at 1.5B and 7B with one GRPO + LoRA recipe and a binary execution reward on Spider. On Spider dev (test-suite evaluator, greedy decoding), execution accuracy rose from 59.1% to 71.8% at 1.5B and from 76.8% to 79.4% at 7B. The larger gain came where the base model had more sampling headroom (pass@8 minus pass@1 of 18.8 vs 6.8 points). That is an observation from two model sizes and one seed, not a fitted law.

- Voting over 8 executed samples from the untrained 1.5B recovers 86% of GRPO's gain, with no training.
- At 1.5B the gain is spread out. GRPO's MLP update alone reaches 78% of it and the attention update alone 36%, while the 0.8% most-changed MLP neurons reach only 11%.
- With no style term in the reward, the 1.5B drops table aliases (2.63 to 0.36 per query).
- The gap between single-database and test-suite accuracy stays between 6.4 and 8.6 points. There is no clear sign of reward hacking, and no sign that RL removes the false positives.
