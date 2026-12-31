---
name: FreeConsole
dll: kernel32.dll
header: consoleapi.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Detaches the process from its console. If it is the last process
  using that console, the console window itself closes.
why_use: >-
  Used to close a debug console opened with AllocConsole, or to detach before AttachConsole switches to another console.
related: [AllocConsole, AttachConsole, GetConsoleWindow]
pitfalls:
  - "After detaching, the std handles stop working — printf/WriteConsole will fail."
  - "If many processes share one console, detaching alone does not close the window — it closes when the last process detaches."
keywords: [console, detach console, close console]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL FreeConsole(void);
```

## Parameters

No parameters.

## Terms

| Term | Explanation |
|---|---|
| `BOOL` | TRUE (non-zero) / FALSE (0). Used to report success or failure |
| `HANDLE` | A handle issued by Windows. Not the object itself — a number saying "I will use this". Types cannot be mixed even if numbers match. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |

## Return value

`TRUE` on success, `FALSE` on failure — check `GetLastError()`. Calling it with no console fails.

## Example

```c
AllocConsole();
/* ... debug output ... */
FreeConsole();   /* console window closes */
```
