---
name: GetQueuedCompletionStatus
dll: kernel32.dll
header: ioapiset.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Takes one finished-I/O notification out of a completion port. If there is none, it waits.
why_use: >-
  An IOCP server's worker threads call this in a loop — each time an I/O operation finishes, one comes out and they carry on. They can wait without eating CPU.
related: [CreateIoCompletionPort, PostQueuedCompletionStatus, GetOverlappedResult, ReadFile]
pitfalls:
  - "Not every FALSE return means everything failed — if lpOverlapped is not NULL, one I/O operation finished with an error; clean up that client and keep looping. Only lpOverlapped NULL + FALSE is a real failure/timeout."
  - "The timeout is in milliseconds. Pass INFINITE and it waits forever."
  - "Notifications you put in yourself with PostQueuedCompletionStatus also come out here — they're used to tell workers to stop."
keywords: [IOCP, dequeue, worker, wait]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetQueuedCompletionStatus(
  HANDLE       CompletionPort,
  LPDWORD      lpNumberOfBytesTransferred,
  PULONG_PTR   lpCompletionKey,
  LPOVERLAPPED *lpOverlapped,
  DWORD        dwMilliseconds
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| CompletionPort | <span class="sal sal-in">[in]</span> | HANDLE | Port handle |
| lpNumberOfBytesTransferred | <span class="sal sal-out">[out]</span> | LPDWORD | Byte count of the finished I/O |
| lpCompletionKey | <span class="sal sal-out">[out]</span> | PULONG_PTR | The identifying number given when the handle was attached |
| lpOverlapped | <span class="sal sal-out">[out]</span> | LPOVERLAPPED* | Address of the OVERLAPPED used when starting the I/O |
| dwMilliseconds | <span class="sal sal-in">[in]</span> | DWORD | Time to wait (ms). `INFINITE` = forever |

## Values

**[INVALID_*, ERROR_*, FILE_*, WAIT_* Values →](/gwapi/en/api/getqueuedcompletionstatus/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the thing itself — a number that says "I'll use this one". Handles of different types can't be mixed even if the numbers match. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `OVERLAPPED` | A struct recording that an async (overlapped) I/O operation was started. `Offset/OffsetHigh` = file position, `hEvent` = the event that notifies when done. Don't destroy/move the struct and buffer until the I/O finishes |
| **Worker thread** | A set of threads that wait for work and do it |

## Return value

`TRUE` on success. If the I/O finished with an error, `FALSE` but lpOverlapped has a value. On timeout/failure, `FALSE` + lpOverlapped `NULL` + `GetLastError()`.

## Example

```c
DWORD bytes; ULONG_PTR key; LPOVERLAPPED ov;
while (1) {
    BOOL ok = GetQueuedCompletionStatus(hPort, &bytes, &key, &ov, INFINITE);
    if (!ok && ov == NULL) break;      /* real failure */
    if (!ok) { /* this client's I/O error - clean up and move on */ continue; }
    /* key = client, bytes = amount of data received */
}
```
