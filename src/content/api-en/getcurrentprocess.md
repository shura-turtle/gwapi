---
name: GetCurrentProcess
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Returns a handle to your own process. It is not a real handle —
  it is the pseudo-handle (HANDLE)-1, a special value for referring to yourself.
why_use: >-
  Used when an API that acts on your own process needs a handle.
  For example DuplicateHandle, GetProcessTimes, or opening a token.
related: [GetCurrentProcessId, OpenProcess, GetCurrentThread]
pitfalls:
  - "The pseudo-handle does not need to be closed with CloseHandle, and closing it does nothing."
  - "This handle cannot be given to another process — it means nothing over there. If you need a real handle, convert it with DuplicateHandle."
keywords: [current process, pseudo handle, own process]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE GetCurrentProcess(void);
```

## Parameters

No parameters.

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Return value

| Name | Hex | Meaning |
|---|---|---|
| `Pseudo handle` | `(HANDLE)-1` | Pseudo handle of your own process — do not CloseHandle it |

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the file/process itself — a number that says "use this one". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |

## Return value

Always returns `(HANDLE)-1`. It never fails, and there is no need to check GetLastError.

## Example

```c
HANDLE me = GetCurrentProcess();
FILETIME c, e, k, u;
GetProcessTimes(me, &c, &e, &k, &u); /* your own CPU time */
```
