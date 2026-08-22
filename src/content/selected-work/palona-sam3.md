---
title: "Interaction Tracking with Meta SAM3"
sub-title: "Palona AI · Research Internship"
date: "2026-06-01"
description: "An end-to-end supervised fine-tuning system that turns object-level visual tracking into event-level interaction understanding."
tags: ["Computer Vision", "Video Understanding", "PyTorch", "SAM3"]
---

At Palona AI, I owned the supervised fine-tuning workflow for Meta SAM3 across video curation, temporal annotation, training-data preparation, GPU fine-tuning, and holdout evaluation.

## Scope

- Curated and labeled **100+ videos**, **200K+ frames**, and **300+ interactions**.
- Trained and evaluated on an **NVIDIA A100 80GB GPU**.
- Composed tracked objects into operational events such as *table touch* and *table occupied*.

## Debugging the representation

I discovered that overlapping interaction masks were overwriting one another. I changed the representation so one participant object could be shared across simultaneous interactions. Loss improved by **15%** after the fix.

## Result

After hyperparameter sweeps and iterative error analysis, holdout event-level interaction accuracy improved from more than 50% to **96.81%**. The evaluation measured whether an interaction was detected and timed correctly, rather than requiring frame-perfect participant segmentation.
