---
name: WaitForMultipleObjects
dll: kernel32.dll
header: synchapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Waits on many objects at the same time. You can choose
  "only when all are done" or "one finishing is enough".
why_use: >-
  Used to wait until many threads finish, or to wait for one of several
  processes to die. More correct than waiting on them one by one.
related: [WaitForSingleObject, CreateThread]
pitfalls:
  - "You can pass at most 64 handles (MAXIMUM_WAIT_OBJECTS). With more, you must split the wait."
  - "With bWaitAll FALSE, the return value says which one finished — WAIT_OBJECT_0 + index."
keywords: [wait multiple, wait, many threads]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD WaitForMultipleObjects(
  DWORD        nCount,
  const HANDLE *lpHandles,
  BOOL         bWaitAll,
  DWORD        dwMilliseconds
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| nCount | <span class="sal sal-in">[in]</span> | DWORD | How many handles to wait on (at most 64) |
| lpHandles | <span class="sal sal-in">[in]</span> | const HANDLE* | Array holding the handles to wait on |
| bWaitAll | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` = return only when all are signaled. `FALSE` = return when one is |
| dwMilliseconds | <span class="sal sal-in">[in]</span> | DWORD | Timeout (ms). `INFINITE` also works |

## Values

**[Return value, Parameter Values →](/gwapi/en/api/waitformultipleobjects/values/)**

## Terms

### Handle details

A handle is something Windows hands you — it is not the object itself. On this page —

- **`nCount`** — an object handle. Where it comes from: the relevant create/open API. Required access: only within the access requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when you are done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `HANDLE` | A handle handed out by Windows. Not the file/process itself — a number saying "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

With `bWaitAll FALSE` it returns `WAIT_OBJECT_0 + index` — so you know which handle finished. `WAIT_TIMEOUT` means time ran out. `WAIT_FAILED` means it failed.

## Example

```c
HANDLE hs[2] = { thread1, thread2 };
/* wait until both finish */
WaitForMultipleObjects(2, hs, TRUE, INFINITE);
```
