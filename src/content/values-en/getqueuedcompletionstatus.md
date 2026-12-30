---
title: "GetQueuedCompletionStatus values"
api: "GetQueuedCompletionStatus"
slug_ref: "getqueuedcompletionstatus"
---

All the values used on this page are collected here — no need to look elsewhere.

## Related values

| Name | Hex | Meaning |
|---|---|---|
| `INVALID_HANDLE_VALUE` | `0xFFFFFFFF (-1)` | Says to create a new port / returned on failure |
| `INFINITE` | `0xFFFFFFFF` | Wait indefinitely |
| `ERROR_IO_PENDING` | `0x3E5 (997)` | Async I/O in progress, not finished yet |
| `ERROR_IO_INCOMPLETE` | `0x3E4 (996)` | Overlapped I/O not finished yet |
| `FILE_FLAG_OVERLAPPED` | `0x40000000` | Flag to open asynchronously in CreateFileW |

| Error | Hex | Meaning |
|---|---|---|
| `WAIT_TIMEOUT` | `0x102 (258)` | Timed out, nothing arrived |
