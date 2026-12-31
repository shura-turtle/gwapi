---
name: ResetEvent
dll: kernel32.dll
header: synchapi.h
category: synchronization
status: documented
min_windows: Windows XP+
summary: >-
  Lowers the event flag again (makes it non-signaled).
  Waiters will stay stopped until the next SetEvent.
why_use: >-
  Used when you want to reuse a manual-reset event for another round.
  For example, after a job finishes and the flag is raised, lower the flag again
  for the next job.
related: [CreateEventW, SetEvent, WaitForSingleObject]
pitfalls:
  - "ResetEvent is not very necessary for an auto-reset event — as soon as one waiter is released, the flag has already fallen by itself."
  - "If the reset time collides with a waiter waking up, a race condition can occur. Define clearly who does the reset."
keywords: [event, reset, signal, synchronization, manual reset]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL ResetEvent(
  HANDLE hEvent
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hEvent | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the event to make non-signaled |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Required access

| Name | Hex | Meaning |
|---|---|---|
| `EVENT_MODIFY_STATE` | `0x0002` | For SetEvent/ResetEvent |
| `MUTEX_MODIFY_STATE` | `0x0001` | For ReleaseMutex |
| `SEMAPHORE_MODIFY_STATE` | `0x0002` | For ReleaseSemaphore |
| `SYNCHRONIZE` | `0x00100000` | For waiting |

## Terms

### Handle details

A handle is a handle given by Windows — not the object itself. On this page —

- **`hEvent`** — handle of the event. Where it comes from: CreateEventW / OpenEventW. Required access: EVENT_MODIFY_STATE is needed to SetEvent/ResetEvent.
- **Types cannot be mixed** — passing a file handle where a process is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number is the same, a different type will not work.
- Close it after use — normally CloseHandle, RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the file/process itself — a number that says "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

Non-zero on success, `FALSE` on failure (check GetLastError()).

## Example

```c
ResetEvent(hDone);                  /* lower the flag again */
start_worker();
/* when the worker finishes it will SetEvent(hDone) */
WaitForSingleObject(hDone, INFINITE);
```
