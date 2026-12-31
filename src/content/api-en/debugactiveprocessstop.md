---
name: DebugActiveProcessStop
dll: kernel32.dll
header: debugapi.h
category: debug
status: documented
min_windows: Windows XP+
summary: >-
  Detaches the debugger from a process attached with DebugActiveProcess.
  After detaching, the target process keeps running on its own.
why_use: >-
  Used when you want to leave the debugger but do not want to kill the
  target program.
  If you close the debugger without calling this, the target usually dies too.
related: [DebugActiveProcess, WaitForDebugEvent, ContinueDebugEvent]
pitfalls:
  - "Before detaching, first clean up any stopped threads and any breakpoints (int3) you placed. If a breakpoint remains, the target will crash once there is no debugger."
  - "If you give a PID you did not attach to, it returns FALSE."
keywords: [debug, detach, detach debugger]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL DebugActiveProcessStop(
  DWORD dwProcessId
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwProcessId | <span class="sal sal-in">[in]</span> | DWORD | The PID of the process to detach from. The same number you gave to DebugActiveProcess |

## Values

**[DEBUG_EVENT.dwDebugEventCode, ContinueDebugEvent dwContinueStatus, EXCEPTION_RECORD.ExceptionCode essentials Values →](/gwapi/en/api/debugactiveprocessstop/values/)**

## Terms

| Term | Explanation |
|---|---|
| **Detach** | Removing the debugger's attachment and letting the target keep running freely |
| **Breakpoint** | A stopping point the debugger places in the target's code. When that spot is reached, the process stops |
| **PID** | Process ID, the number of each running program |
| `DWORD` | A 32-bit unsigned integer |
| `BOOL` | A true/false value. `TRUE` = success, `FALSE` = failure |

## Return value

On success `TRUE`, on failure `FALSE` + `GetLastError()`.

## Example

```c
/* ... debugging is done; detach without killing the target ... */
if (!DebugActiveProcessStop(pid)) {
    printf("detach fail: %lu\n", GetLastError());
}
/* the target is running on; your debugger can close now */
```
