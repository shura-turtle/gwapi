---
name: CreateIoCompletionPort
dll: kernel32.dll
header: ioapiset.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Creates an I/O completion port, or associates a file/pipe/socket handle
  with a port. When async I/O finishes, the notifications collect at this
  port.
why_use: >-
  Windows' best way to handle many clients with few threads — servers and
  network apps use it. Instead of waiting on each I/O, you pull only the
  completed ones from the port.
related: [GetQueuedCompletionStatus, PostQueuedCompletionStatus, ReadFile, WriteFile, CreateFileW]
pitfalls:
  - "A handle can only be associated with a port if it was opened with FILE_FLAG_OVERLAPPED."
  - "Once associated with a port it cannot be detached — it ends only when the handle is closed."
  - "NumberOfConcurrentThreads 0 means the number of CPU cores. Setting it too high makes threads fight each other."
  - "CompletionKey is a marker value you choose (a pointer works too) — used to tell which client/file it is."
keywords: [IOCP, completion port, async, server]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE CreateIoCompletionPort(
  HANDLE    FileHandle,
  HANDLE    ExistingCompletionPort,
  ULONG_PTR CompletionKey,
  DWORD     NumberOfConcurrentThreads
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| FileHandle | <span class="sal sal-in">[in]</span> | HANDLE | The file/pipe/socket handle to associate. `INVALID_HANDLE_VALUE` to just create a new port |
| ExistingCompletionPort | <span class="sal sal-in">[in]</span> | HANDLE | An existing port. `NULL` to create a new one |
| CompletionKey | <span class="sal sal-in">[in]</span> | ULONG_PTR | Marker value for this handle — it comes back on completion |
| NumberOfConcurrentThreads | <span class="sal sal-in">[in]</span> | DWORD | Number of threads allowed to run concurrently. 0 = number of CPU cores |

## Values

All values used on this page are collected here — no need to look elsewhere.

### Related values

| Name | Hex | Meaning |
|---|---|---|
| `INVALID_HANDLE_VALUE` | `0xFFFFFFFF (-1)` | Means "create a new port" / returned on failure |
| `INFINITE` | `0xFFFFFFFF` | Wait without limit |
| `ERROR_IO_PENDING` | `0x3E5 (997)` | Async I/O is in progress, not finished yet |
| `ERROR_IO_INCOMPLETE` | `0x3E4 (996)` | Overlapped I/O has not finished yet |
| `FILE_FLAG_OVERLAPPED` | `0x40000000` | Flag to open asynchronously in CreateFileW |

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the object itself — a number saying "I will use this". Different types cannot be mixed even if the numbers match. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| `OVERLAPPED` | Struct recording that an async (overlapped) I/O was started. `Offset/OffsetHigh` = file position, `hEvent` = event notified on completion. Do not delete/move the struct or buffer until the I/O finishes |
| **IOCP** | I/O Completion Port — a queue collecting async I/O completion notifications |
| `ULONG_PTR` | An integer the size of a pointer. For holding a marker value/pointer |

## Return value

The port handle on success. `NULL` + `GetLastError()` on failure. Close it with `CloseHandle` when done.

## Example

```c
/* create a new port */
HANDLE hPort = CreateIoCompletionPort(INVALID_HANDLE_VALUE, NULL, 0, 0);
/* associate the file handle with the port (key = client pointer) */
CreateIoCompletionPort(hFile, hPort, (ULONG_PTR)client, 0);
/* now when overlapped ReadFile finishes, it appears at the port */
```
