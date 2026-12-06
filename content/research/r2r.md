---
title: "R2R: Routing and Reflection for Reliable LLM Generation"
order: 2
tier: "featured"
selected: 2
period: "Spring 2026, extended Nov 2026"
role: "CSCI 544 team of 5. My part: co-led the Reflector with Akash Ravi. Teammates built the router and retrieval."
short: "A model's own label entropy predicts its errors better than asking it how confident it is. I co-led the Reflector."
links: [{"label": "Code", "url": "https://github.com/XtraLuck21/r2r-router-optimization"}]
---

Can a model's own logits tell us when to re-check an answer? Across Qwen2.5 3B, 7B, 14B and 32B on multiple-choice QA, label entropy predicts the model's errors with AUC up to 0.898, 12.8 to 20.8 points above asking the model how confident it is.

- A gate on label entropy and top-2 margin decides when to reflect, and lands within 0.6 to 1.9 accuracy points of an oracle gate.
- Across six reflection policies and four prompts, when to reflect mattered more than how.
- The project's retrieval had silently returned no passages. After I found and fixed this, 15 retrieval setups re-evaluated with paired bootstrap intervals gave no reliable gain at any model size.
