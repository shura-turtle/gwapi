---
title: "SignalObjectAndWait Values"
api: "SignalObjectAndWait"
slug_ref: "signalobjectandwait"
---

All the values used on this page are collected here — no need to look elsewhere.

## Return value — wait result

| Name | Hex | Meaning |
|---|---|---|
| `WAIT_OBJECT_0` | `0x00000000 (0)` | The waited object is signaled |
| `WAIT_TIMEOUT` | `0x00000102 (258)` | Timed out |
| `WAIT_IO_COMPLETION` | `0x000000C0 (192)` | Woke for an APC (bAlertable TRUE) |
| `WAIT_FAILED` | `0xFFFFFFFF (-1)` | Failed — check GetLastError() |

## dwMilliseconds

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x0` | Check and return immediately |
| `INFINITE` | `0xFFFFFFFF` | Wait forever |
