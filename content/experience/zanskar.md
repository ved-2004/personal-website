---
company: "Zanskar Research"
role: "Software Engineering Intern"
where: "Trading startup, Bengaluru"
period: "Jan to May 2025"
order: 3
summary: "Cut p95 instrument search latency from 60 ms to 14 ms on a platform now serving 25K+ traders."
stack: "Go, Gin, gRPC, Elasticsearch, PostgreSQL, TimescaleDB, Redis, Docker"
---

- Cut p95 instrument search latency from 60 ms to 14 ms under heavy load with an Elasticsearch index, fuzzy matching and ranking tuned on trader feedback.
- Removed instrument collisions on a platform now serving 25K+ traders when scaling from one exchange to two, with a canonical identifier and a daily job that assigns it.
- Shipped 15 production REST APIs for search, auth and data validation, defining contracts with the Android and web teams.
- Built in-house 2FA with OTP, instant session revocation and retry lockout, which cleared the compliance review that gated launch.
- Added a gRPC client to the C++ margin service after a regulatory change moved margin calculation out of the web backend.
