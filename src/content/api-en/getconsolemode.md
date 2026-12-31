---
name: GetConsoleMode
dll: kernel32.dll
header: consoleapi.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Reads the current mode flags of a console input/output handle.
  The mode controls console behavior (echo, line mode, ANSI colors).
why_use: >-
  Read first to save the old mode before SetConsoleMode changes it, so you can restore it later.
related: [SetConsoleMode, GetStdHandle, WriteConsoleW]
pitfalls:
  - "Input and output handles use different flags — meaning depends on which handle it is."
  - "Fails if the handle is not a console (redirected) — ERROR_INVALID_HANDLE (6)."
keywords: [console, mode, flags, ansi, virtual terminal]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL GetConsoleMode(
  HANDLE  hConsoleHandle,
  LPDWORD lpMode
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hConsoleHandle | <span class="sal sal-in">[in]</span> | HANDLE | Console input or output handle |
| lpMode | <span class="sal sal-out">[out]</span> | LPDWORD | Address of a DWORD that receives the mode flags |

## Values

**[lpMode (input/output) values →](/gwapi/en/api/getconsolemode/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the object itself — a number saying "I will use this". Types cannot be mixed even if numbers match. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| `LPDWORD` | Address of a DWORD. The API writes the result number there (an out parameter) |

## Return value

`TRUE` on success, `FALSE` on failure — check `GetLastError()`.

## Example

```c
DWORD mode;
HANDLE hOut = GetStdHandle(STD_OUTPUT_HANDLE);
if (GetConsoleMode(hOut, &mode))
    SetConsoleMode(hOut, mode | ENABLE_VIRTUAL_TERMINAL_PROCESSING);
```
