---
title: "WaitForMultipleObjectsEx Values"
api: "WaitForMultipleObjectsEx"
slug_ref: "waitformultipleobjectsex"
---

All the values used on this page are collected here — no need to look elsewhere.

## Return value

| Name | Hex | Meaning |
|---|---|---|
| `WAIT_OBJECT_0 + i` | `0 + i` | Handle i is signaled (bWaitAll FALSE) |
| `WAIT_ABANDONED_0 + i` | `0x80 + i` | Mutex i's owner died without releasing it |
| `WAIT_IO_COMPLETION` | `0x000000C0 (192)` | Woke for an APC |
| `WAIT_TIMEOUT` | `0x00000102 (258)` | Timed out |
| `WAIT_FAILED` | `0xFFFFFFFF (-1)` | Failed — check GetLastError() |

## Limits

| Name | Hex | Meaning |
|---|---|---|
| `MAXIMUM_WAIT_OBJECTS` | `64` | Maximum number of handles |
| `INFINITE` | `0xFFFFFFFF` | Wait forever |
