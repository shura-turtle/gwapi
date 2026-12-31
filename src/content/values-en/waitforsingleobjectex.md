---
title: "WaitForSingleObjectEx Values"
api: "WaitForSingleObjectEx"
slug_ref: "waitforsingleobjectex"
---

All the values used on this page are collected here — no need to look elsewhere.

## Return value — wait result

| Name | Hex | Meaning |
|---|---|---|
| `WAIT_OBJECT_0` | `0x00000000 (0)` | Signaled |
| `WAIT_ABANDONED` | `0x00000080 (128)` | Mutex owner died without releasing it |
| `WAIT_IO_COMPLETION` | `0x000000C0 (192)` | Woke for an APC |
| `WAIT_TIMEOUT` | `0x00000102 (258)` | Timed out |
| `WAIT_FAILED` | `0xFFFFFFFF (-1)` | Failed — check GetLastError() |

## dwMilliseconds

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x0` | Check and return immediately |
| `INFINITE` | `0xFFFFFFFF` | Wait forever |
