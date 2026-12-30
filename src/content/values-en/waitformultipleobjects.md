---
title: "WaitForMultipleObjects Values"
api: "WaitForMultipleObjects"
slug_ref: "waitformultipleobjects"
---

All the values used on this page are collected here — no need to look elsewhere.

## Return value — wait results (complete)

| Name | Hex | Meaning |
|---|---|---|
| `WAIT_OBJECT_0 + i` | `0x00000000 + i` | Object number i has finished (when bWaitAll = FALSE) |
| `WAIT_ABANDONED_0 + i` | `0x00000080 + i` | Mutex number i is abandoned |
| `WAIT_IO_COMPLETION` | `0x000000C0 (192)` | Woke up because of an APC/I/O completion (Ex version only) |
| `WAIT_TIMEOUT` | `0x00000102 (258)` | Timed out |
| `WAIT_FAILED` | `0xFFFFFFFF (-1)` | Failed — check with GetLastError() |

## Parameter values

| Name | Hex | Meaning |
|---|---|---|
| `MAXIMUM_WAIT_OBJECTS` | `0x40 (64)` | Most objects you can wait on at once |
| `INFINITE` | `0xFFFFFFFF` | Passed in dwMilliseconds, waits until it finishes |
| `bWaitAll = TRUE` | `0x1` | Return only when all objects have finished |
| `bWaitAll = FALSE` | `0x0` | Return as soon as any one finishes |
