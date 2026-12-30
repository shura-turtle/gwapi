---
title: "SetThreadPriority values"
api: "SetThreadPriority"
slug_ref: "setthreadpriority"
---

All the values used on this page are collected here — no need to look elsewhere.

## nPriority — all THREAD_PRIORITY_*

| Name | Hex | Meaning |
|---|---|---|
| `THREAD_PRIORITY_IDLE` | `0xFFFFFFF1 (-15)` | Lowest |
| `THREAD_PRIORITY_LOWEST` | `0xFFFFFFFE (-2)` | Low |
| `THREAD_PRIORITY_BELOW_NORMAL` | `0xFFFFFFFF (-1)` | Below normal |
| `THREAD_PRIORITY_NORMAL` | `0x0 (0)` | Normal |
| `THREAD_PRIORITY_ABOVE_NORMAL` | `0x1 (1)` | Above normal |
| `THREAD_PRIORITY_HIGHEST` | `0x2 (2)` | High |
| `THREAD_PRIORITY_TIME_CRITICAL` | `0xF (15)` | Highest — be careful |
| `THREAD_MODE_BACKGROUND_BEGIN` | `0x00010000` | Start background mode |
| `THREAD_MODE_BACKGROUND_END` | `0x00020000` | End background mode |
