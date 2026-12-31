---
name: GenerateConsoleCtrlEvent
dll: kernel32.dll
header: wincon.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Sends a Ctrl+C / Ctrl+Break style signal to the processes
  sharing the console.
why_use: >-
  Used to ask a child process to stop cleanly by sending Ctrl+C, instead of force-killing it with TerminateProcess.
related: [SetConsoleCtrlHandler, AttachConsole, CreateProcessW]
pitfalls:
  - "Only CTRL_C_EVENT and CTRL_BREAK_EVENT can be generated — not CLOSE/LOGOFF/SHUTDOWN."
  - "dwProcessGroupId = 0 hits every process sharing the console, including yourself — ignore it first with SetConsoleCtrlHandler(NULL, TRUE) if you must not stop."
  - "The target must share your console — you cannot signal a process on another console."
keywords: [console, ctrl+c, signal, break]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL GenerateConsoleCtrlEvent(
  DWORD dwCtrlEvent,
  DWORD dwProcessGroupId
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwCtrlEvent | <span class="sal sal-in">[in]</span> | DWORD | Event to send — `CTRL_C_EVENT` or `CTRL_BREAK_EVENT` |
| dwProcessGroupId | <span class="sal sal-in">[in]</span> | DWORD | Process group ID. `0` means everyone sharing the console |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### dwCtrlEvent တန်ဖိုးများ / values

| Name | Hex | Meaning |
|---|---|---|
| `CTRL_C_EVENT` | `0` | As if Ctrl+C was pressed |
| `CTRL_BREAK_EVENT` | `1` | As if Ctrl+Break was pressed |

## Terms

| Term | Explanation |
|---|---|
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Used for flags, sizes, and error codes |

## Return value

`TRUE` on success, `FALSE` on failure — check `GetLastError()`.

## Example

```c
/* ask children sharing this console to stop, but not us */
SetConsoleCtrlHandler(NULL, TRUE);   /* ignore Ctrl+C */
GenerateConsoleCtrlEvent(CTRL_C_EVENT, 0);
Sleep(1000);
SetConsoleCtrlHandler(NULL, FALSE);  /* stop ignoring */
```
