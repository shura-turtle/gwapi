---
name: GetOverlappedResult
dll: kernel32.dll
header: ioapiset.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Checks whether an async I/O operation is finished, and if needed waits until it finishes and takes the byte count.
why_use: >-
  The simplest way to collect the result after starting an overlapped ReadFile/WriteFile. Async code that doesn't use IOCP waits with this.
related: [ReadFile, WriteFile, CancelIoEx, CreateIoCompletionPort]
pitfalls:
  - "If you pass bWait FALSE and it isn't finished yet, FALSE + ERROR_IO_INCOMPLETE (996) — this isn't a serious error, check again later."
  - "If you pass bWait TRUE, the thread stops and waits until it finishes — the benefit of doing it async can be lost, so only use it when there's no other work."
  - "If you created the OVERLAPPED's hEvent yourself, you can also wait on that event with WaitForSingleObject."
keywords: [overlapped, wait, async result]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetOverlappedResult(
  HANDLE       hFile,
  LPOVERLAPPED lpOverlapped,
  LPDWORD      lpNumberOfBytesTransferred,
  BOOL         bWait
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFile | <span class="sal sal-in">[in]</span> | HANDLE | The handle the I/O was started on |
| lpOverlapped | <span class="sal sal-in">[in]</span> | LPOVERLAPPED | The OVERLAPPED used when starting the I/O |
| lpNumberOfBytesTransferred | <span class="sal sal-out">[out]</span> | LPDWORD | Bytes actually read/written |
| bWait | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` = wait until finished, `FALSE` = check and return immediately |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Related values

| Name | Hex | Meaning |
|---|---|---|
| `INVALID_HANDLE_VALUE` | `0xFFFFFFFF (-1)` | Says create a new port / returned on failure |
| `INFINITE` | `0xFFFFFFFF` | Wait without limit |
| `ERROR_IO_PENDING` | `0x3E5 (997)` | Async I/O in progress, not finished yet |
| `ERROR_IO_INCOMPLETE` | `0x3E4 (996)` | Overlapped I/O not finished yet |
| `FILE_FLAG_OVERLAPPED` | `0x40000000` | Flag to open async in CreateFileW |

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the thing itself — a number that says "I'll use this one". Handles of different types can't be mixed even if the numbers match. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `OVERLAPPED` | A struct recording that an async (overlapped) I/O operation was started. `Offset/OffsetHigh` = file position, `hEvent` = the event that notifies when done. Don't destroy/move the struct and buffer until the I/O finishes |
| `BOOL` | `TRUE` (non-zero) = success, `FALSE` (0) = failure. On failure, check the reason with `GetLastError()` |

## Return value

On success, `TRUE` + the byte count. On failure/not finished yet, `FALSE` + `GetLastError()` (996 = not finished yet).

## Example

```c
OVERLAPPED ov = {0};
ov.hEvent = CreateEventW(NULL, TRUE, FALSE, NULL);
DWORD bytes = 0;
ReadFile(hFile, buf, sizeof(buf), NULL, &ov); /* start async */
/* do other work, then collect the result */
if (GetOverlappedResult(hFile, &ov, &bytes, TRUE))
    printf("got %lu bytes\n", bytes);
```
