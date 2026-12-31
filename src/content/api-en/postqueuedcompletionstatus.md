---
name: PostQueuedCompletionStatus
dll: kernel32.dll
header: ioapiset.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Puts a notification of your own into a completion port — not real I/O, just to wake a worker thread.
why_use: >-
  Used to tell worker threads to stop (post with a special key and exit the loop), or to queue your own work in the same line as I/O completions.
related: [CreateIoCompletionPort, GetQueuedCompletionStatus]
pitfalls:
  - "If you want to stop each worker, post once per thread — a single post wakes only one thread."
  - "Passing NULL for lpOverlapped and using a special key lets the worker tell it apart from real I/O."
keywords: [IOCP, post, wake, stop]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL PostQueuedCompletionStatus(
  HANDLE       CompletionPort,
  DWORD        dwNumberOfBytesTransferred,
  ULONG_PTR    dwCompletionKey,
  LPOVERLAPPED lpOverlapped
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| CompletionPort | <span class="sal sal-in">[in]</span> | HANDLE | Port handle |
| dwNumberOfBytesTransferred | <span class="sal sal-in">[in]</span> | DWORD | The byte count you want to tell the worker (you define it) |
| dwCompletionKey | <span class="sal sal-in">[in]</span> | ULONG_PTR | A marker value — e.g. a special key meaning stop |
| lpOverlapped | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPOVERLAPPED | Normally `NULL` (to show it is not real I/O) |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Related values

| Name | Hex | Meaning |
|---|---|---|
| `INVALID_HANDLE_VALUE` | `0xFFFFFFFF (-1)` | Says to create a new port / returned on failure |
| `INFINITE` | `0xFFFFFFFF` | Wait without limit |
| `ERROR_IO_PENDING` | `0x3E5 (997)` | Async I/O is in progress, not finished yet |
| `ERROR_IO_INCOMPLETE` | `0x3E4 (996)` | Overlapped I/O has not finished yet |
| `FILE_FLAG_OVERLAPPED` | `0x40000000` | Flag to open asynchronously in CreateFileW |

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the object itself — it is a number saying "I will use this". A different type cannot be mixed in even if the number matches. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `OVERLAPPED` | A struct recording that an async (overlapped) I/O has been started. `Offset/OffsetHigh` = file position, `hEvent` = event notified when done. Do not destroy/move the struct or buffer until the I/O finishes |
| **Worker thread** | A thread that waits to take work from the port |

## Return value

`TRUE` on success. On failure `FALSE` + `GetLastError()`.

## Example

```c
#define KEY_QUIT 0xDEAD
/* tell the workers to stop - once per thread */
for (int i = 0; i < nWorkers; i++)
    PostQueuedCompletionStatus(hPort, 0, KEY_QUIT, NULL);
```
