---
title: "ReadFileEx values"
api: "ReadFileEx"
slug_ref: "readfileex"
---

All the values used on this page are collected here — no need to look elsewhere.

## Related values

| Name | Hex | Meaning |
|---|---|---|
| `INVALID_HANDLE_VALUE` | `0xFFFFFFFF (-1)` | Says to create a new port / returned on failure |
| `INFINITE` | `0xFFFFFFFF` | Wait with no time limit |
| `ERROR_IO_PENDING` | `0x3E5 (997)` | Async I/O is in progress, not finished yet |
| `ERROR_IO_INCOMPLETE` | `0x3E4 (996)` | Overlapped I/O is not finished yet |
| `FILE_FLAG_OVERLAPPED` | `0x40000000` | Flag to open asynchronously in CreateFileW |

## Callback form

```c
VOID WINAPI Done(DWORD dwErrorCode, DWORD dwBytes, LPOVERLAPPED ov);
```

| Error | Hex | Meaning |
|---|---|---|
| `ERROR_HANDLE_EOF` | `0x26 (38)` | Reached the end of the file (comes in the callback) |
