---
title: "Interaction Tracking with Fine-Tuned Meta SAM3"
sub-title: "Palona AI · Research Internship"
date: "2026-07-15"
description: "An end-to-end supervised fine-tuning system that turns object-level visual tracking into event-level interaction understanding."
external_url: "https://palona.ai/"
tags: ["Computer Vision", "Video Understanding", "PyTorch", "SAM3"]
---

At [Palona AI](https://palona.ai/), I owned the supervised fine-tuning workflow for [Meta SAM3](https://ai.meta.com/sam3/) across video curation, temporal annotation, training-data preparation, GPU fine-tuning, and holdout evaluation.

## Scope

- Curated and labeled **100+ videos**, **200K+ frames**, and **300+ interactions**.
- Trained and evaluated on an **NVIDIA A100 80GB GPU**.
- Composed tracked objects into operational events for the restaurant industry.

## Debugging the representation

I discovered that overlapping interaction masks were overwriting one another. My discovery led to a change in the representation so one participant object could be shared across simultaneous interactions, resulting in a **15% improvement in loss**.

## Result

After hyperparameter sweeps and iterative error analysis, holdout event-level interaction accuracy improved from less than 50% to **96.81%**. The evaluation measured whether an interaction was detected and timed correctly, rather than requiring frame-perfect participant segmentation.
