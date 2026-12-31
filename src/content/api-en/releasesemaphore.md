---
name: ReleaseSemaphore
dll: kernel32.dll
header: synchapi.h
category: synchronization
status: documented
min_windows: Windows XP+
summary: >-
  Increases a semaphore's count. When the count increases, that many waiting
  threads wake up and can continue.
why_use: >-
  Used when work is finished and a slot is given back, or when a producer
  has added new data and tells the consumer "you can take it now".
related: [CreateSemaphoreW, WaitForSingleObject]
pitfalls:
  - "Increasing the count beyond the maximum returns FALSE with ERROR_TOO_MANY_POSTS (298), and the count does not change."
  - "Unlike a mutex there is no owner — any thread can release it. So if you release twice by mistake, the count goes too high and the limit breaks."
keywords: [semaphore, release, count, synchronization]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL ReleaseSemaphore(
  HANDLE hSemaphore,
  LONG   lReleaseCount,
  LPLONG lpPreviousCount
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hSemaphore | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the semaphore |
| lReleaseCount | <span class="sal sal-in">[in]</span> | LONG | How much to increase the count by. Must be greater than 0, usually `1` |
| lpPreviousCount | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPLONG | Place to return the old count from before the increase. `NULL` if not needed |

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

- **`hSemaphore`** — handle of the semaphore. Where it comes from: CreateSemaphoreW. Required access: SEMAPHORE_MODIFY_STATE is needed to release.
- **Types cannot be mixed** — passing a file handle where a process is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number is the same, a different type will not work.
- Close it after use — normally CloseHandle, RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the file/process itself — a number that says "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `LONG` | 32-bit integer |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **NULL** | The value 0 meaning nothing/not provided. For a pointer, it points nowhere |

## Return value

Non-zero on success, `FALSE` on failure (check GetLastError()). If the count would exceed the maximum, `ERROR_TOO_MANY_POSTS` (298).

## Example

```c
/* producer thread: one item added */
queue_push(item);
ReleaseSemaphore(hItems, 1, NULL);  /* one consumer will wake */
```
