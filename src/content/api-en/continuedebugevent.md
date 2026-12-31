---
name: ContinueDebugEvent
dll: kernel32.dll
header: debugapi.h
category: debug
status: documented
min_windows: Windows XP+
summary: >-
  Tells a target thread stopped by a debug event to continue. Used as a
  pair with WaitForDebugEvent.
why_use: >-
  The target stops on every event. After inspecting and fixing what you
  need, the program only keeps running once you allow it with this API.
  You also state here whether you handled the exception or not.
related: [WaitForDebugEvent, DebugActiveProcess]
pitfalls:
  - "Passing DBG_CONTINUE for an exception event effectively swallows the exception and the program continues. For exceptions you did not handle, pass DBG_EXCEPTION_NOT_HANDLED — otherwise the target's own error handling (SEH) stops working."
  - "The PID/TID must be the values from the struct WaitForDebugEvent returned. Wrong values return FALSE."
keywords: [debug continue, DBG_CONTINUE, DBG_EXCEPTION_NOT_HANDLED, continue]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL ContinueDebugEvent(
  DWORD dwProcessId,
  DWORD dwThreadId,
  DWORD dwContinueStatus
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwProcessId | <span class="sal sal-in">[in]</span> | DWORD | PID of the process where the event happened (`DEBUG_EVENT.dwProcessId`) |
| dwThreadId | <span class="sal sal-in">[in]</span> | DWORD | TID of the thread where the event happened (`DEBUG_EVENT.dwThreadId`) |
| dwContinueStatus | <span class="sal sal-in">[in]</span> | DWORD | `DBG_CONTINUE` (0x00010002) = handled, continue. `DBG_EXCEPTION_NOT_HANDLED` (0x80010001) = I did not handle it, let the target deal with it |

## Values

**[DEBUG_EVENT.dwDebugEventCode, ContinueDebugEvent dwContinueStatus, main EXCEPTION_RECORD.ExceptionCode values →](/gwapi/en/api/continuedebugevent/values/)**

## Terms

| Term | Explanation |
|---|---|
| **SEH** | Structured Exception Handling — the system where a program catches and handles its own exceptions (`__try/__except`) |
| **PID / TID** | Process ID / Thread ID numbers |
| `DWORD` | 32-bit unsigned integer |
| `BOOL` | True/false value. `TRUE` = success, `FALSE` = failure |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
DEBUG_EVENT ev;
WaitForDebugEvent(&ev, INFINITE);

DWORD status = DBG_CONTINUE;
if (ev.dwDebugEventCode == EXCEPTION_DEBUG_EVENT &&
    ev.u.Exception.ExceptionRecord.ExceptionCode != EXCEPTION_BREAKPOINT) {
    /* let the target handle non-breakpoint exceptions itself */
    status = DBG_EXCEPTION_NOT_HANDLED;
}
ContinueDebugEvent(ev.dwProcessId, ev.dwThreadId, status);
```
