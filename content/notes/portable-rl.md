---
title: Offline Compilation of Portable RLVR Adapters Across Base Model Generations
eyebrow: Research Note · Work in Progress
date: December 2026
target: ICML 2027 Target
status: Private repo · Unlisted summary
excerpt: Preliminary results and compute plan for compiling RLVR reasoning policy shifts offline into portable ~16 MB rank-1 adapters across base model generations.
---

## Core Thesis

When a new base model generation releases, teams typically re-run expensive online reinforcement learning with verifiable rewards (RLVR) from scratch to recover the reasoning gains trained into older checkpoints. Recent decode-time transfer methods (such as RAST and proxy-tuning) show that an RL policy's logit shift can carry across models, but they require running multiple models simultaneously at inference time.

This project asks a simpler question: when RLVR improves a model, how much of that improvement is a tiny, portable update that can be compiled offline into a standalone low-rank adapter and moved to a newer base model?

Our compiler extracts the RL shift offline and compiles it into a single rank-1 (~16 MB) adapter for a target base model—taking roughly 10 minutes on a single H100, with no online rollouts, no verifier, and zero added inference latency.

## Early Empirical Signal

In preliminary 3-seed runs porting RLVR gains from Qwen2.5-14B (SimpleRL) to Qwen3-14B via a single 16 MB rank-1 adapter (with no measurable degradation on MMLU or ARC):

| Benchmark | Qwen3-14B Base | + Compiled Adapter | Gain (95% CI) |
|---|---:|---:|---:|
| MATH-500 | 56.6% | 61.7% | +5.0 (+3.7 to +6.4) |
| OlympiadBench | 29.4% | 35.8% | +6.4 (+5.2 to +7.6) |
| AIME 24–26 | 5.0% | 8.6% | +3.6 (+1.6 to +5.7) |

That adapter shifts only the tokens where the base model is least certain. A simpler version that shifts every token scores about the same (62.2% on MATH-500, 35.8% on OlympiadBench) and compiles in about 4 minutes, so it is now our default.

At 1.7B, a simple baseline (rank-1 offline DPO) roughly ties our adapter on MATH-500: 53.2% against 52.4%. We haven't run it at 14B yet, so that is the first comparison this compute would pay for.

## Evaluation Check (December 21)

These scores are provisional. While checking our setup, we found that it was holding the RL-trained teacher back: our plain prompt didn't match the chat prompt it was trained with, and a 768-token limit cut off many of its answers. Fixing both raised the 7B teacher by 15.8 points (95% CI +12.8 to +19.0) on MATH training problems:

| 7B teacher accuracy | 768 tokens | 4,096 tokens |
|---|---:|---:|
| Plain prompt | 67.8% | 73.4% |
| Chat prompt | 72.3% | 83.5% |

The same check on MATH-500 is running now. If it holds, we will rebuild the adapters with the chat prompt and re-run every comparison above under the corrected setup, with pass/fail criteria fixed in advance.

## Compute Plan (~150 H100 Hours / ~250 A100 Hours)

To complete the controlled baselines, rank sweeps, and cross-family validation ahead of the January ICML deadline:

| Phase | Experiment Scope | Est. H100 hrs |
|---|---|---:|
| Matched-setup baselines | 3-seed evaluations at 1.7B and 14B under identical chat prompts & 4k-token limits comparing offline compilation against temperature-swept base models, decode-time RAST, and rank-1 offline DPO. | ~35 |
| Intrinsic rank & cross-family transfer | Rank sweep (r ∈ {1, 2, 4, 8, 16}) to measure how compact the portable RL shift is, plus validation on a second model family and a cross-tokenizer pair. | ~45 |
| Converged online RL reference | A properly trained online GRPO baseline on the target base model (replacing short proxy runs) across MATH-500, OlympiadBench, AIME, and MMLU/ARC retention benchmarks. | ~70 |
| Total | Full ablations & multi-seed validation (ICML 2027) | ~150 |

(Equivalent to roughly 250 A100 hours.)

The implementation repository is currently private ahead of submission. Happy to share fuller ablations or walk through the setup and results directly.
