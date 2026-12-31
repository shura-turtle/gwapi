---
name: SetEvent
dll: kernel32.dll
header: synchapi.h
category: synchronization
status: documented
min_windows: Windows XP+
summary: >-
  Raises an event's flag (makes it signaled).
  Threads waiting on that event wake up and can continue.
why_use: >-
  Used to send signals such as "work is done", "data is ready", or "stop now"
  between threads (or between processes).
related: [CreateEventW, ResetEvent, WaitForSingleObject]
pitfalls:
  - "With an auto-reset event, only one waiter is released and the flag drops again by itself. To release everyone, use a manual-reset event."
  - "If you call SetEvent while nobody is waiting yet, a manual-reset event keeps its flag raised, so a later waiter is released immediately."
keywords: [event, set, signal, synchronization, signal event]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetEvent(
  HANDLE hEvent
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hEvent | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the event to signal |

## Values

All values used on this page are collected here — no need to look elsewhere.

### Required access

| Name | Hex | Meaning |
|---|---|---|
| `EVENT_MODIFY_STATE` | `0x0002` | For SetEvent/ResetEvent |
| `MUTEX_MODIFY_STATE` | `0x0001` | For ReleaseMutex |
| `SEMAPHORE_MODIFY_STATE` | `0x0002` | For ReleaseSemaphore |
| `SYNCHRONIZE` | `0x00100000` | For waiting |

## Terms

### Handle details

A handle is a handle issued by Windows — it is not the object itself. On this page —

- **`hEvent`** — handle of the event. Where it comes from: CreateEventW / OpenEventW. Required rights: EVENT_MODIFY_STATE must be included to call SetEvent/ResetEvent.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the file/process itself — a number that says "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

On success non-zero; on failure `FALSE` (check GetLastError()). A wrong handle typically gives `ERROR_INVALID_HANDLE` (6).

## Example

```c
/* inside the worker thread */
do_work();
SetEvent(hDone);        /* signal "done" */
```
