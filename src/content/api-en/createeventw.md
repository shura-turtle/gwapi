---
name: CreateEventW
dll: kernel32.dll
header: synchapi.h
category: synchronization
status: documented
min_windows: Windows XP+
summary: >-
  An event is like a flag — one thread raises it to say "it happened"
  (SetEvent), and waiting threads see it and carry on. This API creates
  that event object.
why_use: >-
  For a worker thread to signal that its work is done, or for the main
  thread to tell a worker "you can start" / "stop now". Give it a name and
  processes can signal each other too.
related: [SetEvent, ResetEvent, WaitForSingleObject, CreateMutexW]
pitfalls:
  - "Choosing manual-reset vs auto-reset wrongly makes for hard-to-find bugs. Manual: all waiters are released until ResetEvent is called. Auto: after one waiter is released, the flag drops by itself."
  - "If an event with the same name already exists, you still get a handle but GetLastError() shows ERROR_ALREADY_EXISTS (183)."
keywords: [event, signal, synchronization, manual reset, auto reset]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE CreateEventW(
  LPSECURITY_ATTRIBUTES lpEventAttributes,
  BOOL                  bManualReset,
  BOOL                  bInitialState,
  LPCWSTR               lpName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpEventAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPSECURITY_ATTRIBUTES | Security / inheritance settings. Normally `NULL` |
| bManualReset | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` = manual-reset (flag stays up until ResetEvent, all waiters released). `FALSE` = auto-reset (flag drops by itself after one waiter is released) |
| bInitialState | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` starts signaled (flag raised), `FALSE` starts non-signaled |
| lpName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Event name. Name it to use it between processes, otherwise `NULL` |

## Values

**[Access rights, create flag values →](/gwapi/en/api/createeventw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPSECURITY_ATTRIBUTES` | Address of a struct bundling security settings and whether the handle is passed to child processes. Normally just pass `NULL` |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it, never changes it. The string must end with `\0` |
| `HANDLE` | A handle issued by Windows. Not the file/process itself — a number saying "I will use this". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| **NULL** | The value 0, meaning "nothing / not supplied". As a pointer it points nowhere |

## Return value

A handle on success, `NULL` on failure (check GetLastError()). If an event with the same name already exists, you get a handle and GetLastError() shows `ERROR_ALREADY_EXISTS` (183).

## Example

```c
HANDLE hDone = CreateEventW(NULL, TRUE, FALSE, NULL);  /* manual-reset */
if (!hDone) { printf("fail: %lu\n", GetLastError()); return 1; }
/* the worker thread will SetEvent(hDone) when its work is done */
WaitForSingleObject(hDone, INFINITE);
printf("worker done\n");
CloseHandle(hDone);
```
