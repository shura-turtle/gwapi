---
name: CancelIoEx
dll: kernel32.dll
header: ioapiset.h
category: file-io
status: documented
min_windows: Windows Vista+
summary: >-
  Requests cancellation of async I/O that has started but not finished.
  Either a single operation, or everything on a handle.
why_use: >-
  To stop a waiting ReadFile/WriteFile on timeout, when the user presses
  cancel, or when a client disconnects. Without stopping it, the buffer
  cannot be freed and hangs around.
related: [ReadFile, WriteFile, GetOverlappedResult, CreateIoCompletionPort]
pitfalls:
  - "Requesting cancellation does not finish the I/O immediately — wait for the completion (IOCP/event) to finish with ERROR_OPERATION_ABORTED (995), then free the buffer/OVERLAPPED. Freeing early can crash."
  - "Passing a NULL lpOverlapped cancels all pending I/O on this handle."
  - "If there is nothing to cancel, FALSE + ERROR_NOT_FOUND (1168) — that can be normal, not a serious error."
keywords: [cancel, async, timeout]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CancelIoEx(
  HANDLE       hFile,
  LPOVERLAPPED lpOverlapped
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFile | <span class="sal sal-in">[in]</span> | HANDLE | Handle the I/O was started on |
| lpOverlapped | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPOVERLAPPED | OVERLAPPED of the I/O to cancel. `NULL` = cancel everything on this handle |

## Values

All values used on this page are collected here — no need to look elsewhere.

### Related values

| Name | Hex | Meaning |
|---|---|---|
| `ERROR_OPERATION_ABORTED` | `0x3E3 (995)` | Finished because the I/O was cancelled |
| `ERROR_NOT_FOUND` | `0x490 (1168)` | No pending I/O to cancel |
| `ERROR_IO_PENDING` | `0x3E5 (997)` | I/O still in progress |

## Terms

| Term | Meaning |
|---|---|
| `HANDLE` | A handle given by Windows. Not the object itself — a number that says "use this one". Numbers of different types can't be mixed even if they match. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `OVERLAPPED` | Struct recording that an async (overlapped) I/O was started. `Offset/OffsetHigh` = file position, `hEvent` = event signaled on completion. Until the I/O finishes, don't destroy/move the struct or buffer |
| `BOOL` | `TRUE` (non-zero) = success, `FALSE` (0) = failure. On failure, check the reason with `GetLastError()` |

## Return value

`TRUE` on success (the cancellation request was accepted; it does not mean it has finished). `FALSE` + `GetLastError()` on failure.

## Example

```c
/* cancel the pending read due to timeout */
CancelIoEx(hFile, &ov);
/* wait for completion - only then free the buffer */
DWORD bytes;
GetOverlappedResult(hFile, &ov, &bytes, TRUE);
```
