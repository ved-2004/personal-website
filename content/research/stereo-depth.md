---
selected: 4
title: "Predictable stereo depth on GPUs shared with perception networks"
order: 4
tier: "featured"
period: "Oct 2026 to present"
role: "EE 451 project and research extension, with Purav Sanghavi and Shaili Gandhi. Research report, November 2026."
short: "Exact stereo matching at 2.36 ms per frame on an A100, 1.38 times faster than libSGM at equal accuracy. Team of three."
links: []
---

We parallelized exact Semi-Global Matching from serial C++ to OpenMP with AVX2 and three CUDA versions, byte-identical on all 200 KITTI 2015 pairs.

- 2.36 ms per frame end to end on an A100, 1.38 times faster than libSGM at the median with equal accuracy.
- Next to a saturating YOLO detector, NVIDIA MPS halves stereo's p99 latency against time-slicing (6.1 vs 11.0 ms) while the detector keeps 93 to 95% of its throughput.
