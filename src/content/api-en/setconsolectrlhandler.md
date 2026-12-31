---
name: SetConsoleCtrlHandler
dll: kernel32.dll
header: wincon.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Registers (or removes) your function for Windows to call back
  when events like Ctrl+C or console close arrive.
why_use: >-
  Used to clean up and exit neatly on Ctrl+C, or to ignore Ctrl+C entirely.
related: [GenerateConsoleCtrlEvent, AllocConsole, FreeConsole]
pitfalls:
  - "The handler runs on a new thread — it can race the main thread, so guard shared data with a lock."
  - "On CTRL_CLOSE_EVENT you only get a few seconds — then the process is force-killed."
  - "Returning TRUE means handled; FALSE passes to the next handler / default behavior."
keywords: [console, ctrl+c, handler, callback, close event]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL SetConsoleCtrlHandler(
  PHANDLER_ROUTINE HandlerRoutine,
  BOOL             Add
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| HandlerRoutine | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PHANDLER_ROUTINE | Your function to call on events. `NULL` + Add=TRUE to ignore Ctrl+C |
| Add | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` = add the handler, `FALSE` = remove it |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Handler ကို ရောက်တဲ့ event များ / events

| Name | Hex | Meaning |
|---|---|---|
| `CTRL_C_EVENT` | `0` | Ctrl+C pressed |
| `CTRL_BREAK_EVENT` | `1` | Ctrl+Break pressed |
| `CTRL_CLOSE_EVENT` | `2` | Console window closed |
| `CTRL_LOGOFF_EVENT` | `5` | User logs off (services only) |
| `CTRL_SHUTDOWN_EVENT` | `6` | System shutdown (services only) |

## Terms

| Term | Explanation |
|---|---|
| `PHANDLER_ROUTINE` | Address of your own function that Windows calls back when an event like Ctrl+C arrives (a callback) |
| `BOOL` | TRUE (non-zero) / FALSE (0). Used to report success or failure |

## Return value

`TRUE` on success, `FALSE` on failure — check `GetLastError()`.

## Example

```c
static volatile BOOL g_stop = FALSE;
BOOL WINAPI Handler(DWORD type) {
    if (type == CTRL_C_EVENT) { g_stop = TRUE; return TRUE; }
    return FALSE;
}
/* in main: */
SetConsoleCtrlHandler(Handler, TRUE);
```
