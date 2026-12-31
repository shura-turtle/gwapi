---
name: ReleaseMutex
dll: kernel32.dll
header: synchapi.h
category: synchronization
status: documented
min_windows: Windows XP+
summary: >-
  Releases a mutex lock you own. As soon as you release it,
  the next waiting thread gets the lock and can continue.
why_use: >-
  Every time you take a mutex and finish handling shared data, you must release it.
  If you do not release it, everyone else will wait forever.
related: [CreateMutexW, OpenMutexW, WaitForSingleObject]
pitfalls:
  - "Trying to release a mutex you do not own returns FALSE with ERROR_NOT_OWNER (288). Only the owning thread itself can release it."
  - "Take it once, release it once. If you took it twice, as in recursion, you must release it twice for it to really be free."
keywords: [mutex, release, unlock, synchronization, release lock]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL ReleaseMutex(
  HANDLE hMutex
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hMutex | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the mutex you own |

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

- **`hMutex`** — handle of the mutex. Where it comes from: CreateMutexW / OpenMutexW. Required access: SYNCHRONIZE is needed to wait.
- **Types cannot be mixed** — passing a file handle where a process is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number is the same, a different type will not work.
- Close it after use — normally CloseHandle, RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the file/process itself — a number that says "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

Non-zero on success, `FALSE` on failure (check GetLastError()). The most common failure is trying to release a mutex you do not own — `ERROR_NOT_OWNER` (288).

## Example

```c
WaitForSingleObject(hMutex, INFINITE);
/* ... handle shared data ... */
ReleaseMutex(hMutex);
```
