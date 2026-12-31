---
name: CreateSemaphoreW
dll: kernel32.dll
header: synchapi.h
category: synchronization
status: documented
min_windows: Windows XP+
summary: >-
  A semaphore is a lock with a count — a mutex lets only one in, but a
  semaphore lets up to a set number in at the same time. This API creates
  that semaphore.
why_use: >-
  For example allowing only 5 connections at once, limiting the amount of
  work in a thread pool, or controlling whether a buffer is full in a
  producer-consumer pattern.
related: [ReleaseSemaphore, WaitForSingleObject, CreateMutexW]
pitfalls:
  - "When the count reaches 0, waiters stay stopped. They only wake when ReleaseSemaphore raises the count again."
  - "lInitialCount cannot be greater than lMaximumCount; if it is, the API fails."
  - "If a semaphore with the same name already exists, you get a handle but the count is not reset, and GetLastError() shows ERROR_ALREADY_EXISTS (183)."
keywords: [semaphore, count, synchronization, limit]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE CreateSemaphoreW(
  LPSECURITY_ATTRIBUTES lpSemaphoreAttributes,
  LONG                  lInitialCount,
  LONG                  lMaximumCount,
  LPCWSTR               lpName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpSemaphoreAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPSECURITY_ATTRIBUTES | Security / inheritance settings. Normally `NULL` |
| lInitialCount | <span class="sal sal-in">[in]</span> | LONG | Starting count. This many threads can enter immediately |
| lMaximumCount | <span class="sal sal-in">[in]</span> | LONG | The maximum the count can rise to (must be greater than 0) |
| lpName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Semaphore name. Name it to use between processes, otherwise `NULL` |

## Values

**[Access rights, create flag values →](/gwapi/en/api/createsemaphorew/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPSECURITY_ATTRIBUTES` | Address of a struct bundling security settings and whether the handle is passed to child processes. Normally just pass `NULL` |
| `LONG` | 32-bit integer |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it, never changes it. The string must end with `\0` |
| `HANDLE` | A handle issued by Windows. Not the file/process itself — a number saying "I will use this". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| **NULL** | The value 0, meaning "nothing / not supplied". As a pointer it points nowhere |

## Return value

A handle on success, `NULL` on failure (check GetLastError()). While the count is greater than 0 it is signaled, so WaitForSingleObject passes immediately and the count drops by one. At count 0, you wait.

## Example

```c
/* allow only 5 connections at once */
HANDLE hSem = CreateSemaphoreW(NULL, 5, 5, NULL);
if (!hSem) { printf("fail: %lu\n", GetLastError()); return 1; }
WaitForSingleObject(hSem, INFINITE);  /* wait until a slot is free */
/* ... use the connection ... */
ReleaseSemaphore(hSem, 1, NULL);      /* give the slot back */
CloseHandle(hSem);
```
