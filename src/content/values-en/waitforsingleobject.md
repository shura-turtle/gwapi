---
title: "WaitForSingleObject Values"
api: "WaitForSingleObject"
slug_ref: "waitforsingleobject"
---

All the values used on this page are collected here — no need to look elsewhere.

## Return value — wait results (complete)

| Name | Hex | Meaning |
|---|---|---|
| `WAIT_OBJECT_0` | `0x00000000 (0)` | What you were waiting for has finished / is signaled |
| `WAIT_ABANDONED` | `0x00000080 (128)` | The mutex's owner thread died without releasing it — the mutex comes to you, but the data may be corrupted |
| `WAIT_IO_COMPLETION` | `0x000000C0 (192)` | Woke up because of an APC / I/O completion (Ex versions only) |
| `WAIT_TIMEOUT` | `0x00000102 (258)` | Timed out, still not finished |
| `WAIT_FAILED` | `0xFFFFFFFF (-1)` | Failed — check with GetLastError() |

## dwMilliseconds — how long to wait

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x00000000` | Check immediately and return (poll) |
| `INFINITE` | `0xFFFFFFFF` | Wait until it finishes |
