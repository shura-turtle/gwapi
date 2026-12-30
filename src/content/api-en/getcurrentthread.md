---
name: GetCurrentThread
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Returns a pseudo-handle to your own thread — (HANDLE)-2.
  The thread version of GetCurrentProcess.
why_use: >-
  Used with APIs that act on your own thread.
  For example SetThreadPriority(GetCurrentThread(), ...).
related: [GetCurrentProcess, GetCurrentThreadId, SetThreadPriority]
pitfalls:
  - "As a pseudo-handle, it does not need CloseHandle. It also cannot be given to another thread/process."
keywords: [current thread, pseudo handle]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE GetCurrentThread(void);
```

## Parameters

No parameters.

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Return value

| Name | Hex | Meaning |
|---|---|---|
| `Pseudo handle` | `(HANDLE)-2` | Pseudo handle of your own thread — do not CloseHandle it |

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the file/process itself — a number that says "use this one". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |

## Return value

Always returns `(HANDLE)-2`. It never fails.

## Example

```c
SetThreadPriority(GetCurrentThread(), THREAD_PRIORITY_ABOVE_NORMAL);
```
