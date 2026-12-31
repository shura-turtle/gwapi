---
name: WaitForDebugEvent
dll: kernel32.dll
header: debugapi.h
category: debug
status: documented
min_windows: Windows XP+
summary: >-
  Waits until something happens (a debug event) in the process being
  debugged, and puts that news into a DEBUG_EVENT struct.
  This API is the debugger's main loop.
why_use: >-
  An exception occurring, a DLL loading, a new thread/process appearing, output text
  coming out — you receive all of these one at a time through this API.
  Each time an event arrives the target is stopped, and it only continues once you call ContinueDebugEvent.
related: [ContinueDebugEvent, DebugActiveProcess, CreateProcessW]
pitfalls:
  - "Once you receive an event, the target process stays stopped until you call ContinueDebugEvent. If you leave the loop, the target stays frozen."
  - "Passing 0 for dwMilliseconds returns immediately without waiting — with no event you get FALSE and ERROR_SEM_TIMEOUT (121). That is not a real error."
keywords: [debug event, debugger loop, DEBUG_EVENT, wait for exception]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL WaitForDebugEvent(
  LPDEBUG_EVENT lpDebugEvent,
  DWORD         dwMilliseconds
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpDebugEvent | <span class="sal sal-out">[out]</span> | LPDEBUG_EVENT | Address of the `DEBUG_EVENT` struct that receives the answer. `dwDebugEventCode` says what happened |
| dwMilliseconds | <span class="sal sal-in">[in]</span> | DWORD | The longest to wait (milliseconds). `INFINITE` waits until an event arrives |

## Event types (dwDebugEventCode)

| Code | Meaning |
|---|---|
| `CREATE_PROCESS_DEBUG_EVENT` (3) | The process has started — includes the exe handle and start address |
| `CREATE_THREAD_DEBUG_EVENT` (2) | A new thread has appeared |
| `EXCEPTION_DEBUG_EVENT` (1) | An exception occurred — breakpoint, access violation, etc. Look in `u.Exception` |
| `LOAD_DLL_DEBUG_EVENT` (6) | A DLL has loaded |
| `UNLOAD_DLL_DEBUG_EVENT` (7) | A DLL has unloaded |
| `OUTPUT_DEBUG_STRING_EVENT` (8) | The target sent text with OutputDebugStringW |
| `EXIT_THREAD_DEBUG_EVENT` (4) | A thread has finished |
| `EXIT_PROCESS_DEBUG_EVENT` (5) | The process has finished — includes the exit code |
| `RIP_EVENT` (9) | The process being debugged can no longer be controlled |

## Values

**[DEBUG_EVENT.dwDebugEventCode, ContinueDebugEvent dwContinueStatus, key EXCEPTION_RECORD.ExceptionCode Values →](/gwapi/en/api/waitfordebugevent/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPDEBUG_EVENT` | Address of a `DEBUG_EVENT` struct. The API writes the answer into this struct |
| **Exception** | An error/event while a program runs — touching memory that does not exist (access violation), reaching a breakpoint, etc. |
| **INFINITE** | The value that says wait with no time limit (0xFFFFFFFF) |
| `DWORD` | 32-bit unsigned integer |
| `BOOL` | True/false value. `TRUE` = an event arrived, `FALSE` = failure/timeout |

## Return value

`TRUE` when an event arrives, with the details in the struct. On timeout (or failure), `FALSE` + `GetLastError()`.

## Example

```c
DEBUG_EVENT ev;
while (WaitForDebugEvent(&ev, INFINITE)) {
    switch (ev.dwDebugEventCode) {
    case EXCEPTION_DEBUG_EVENT:
        printf("exception: %08lx\n",
               ev.u.Exception.ExceptionRecord.ExceptionCode);
        break;
    case LOAD_DLL_DEBUG_EVENT:
        printf("DLL load\n");
        break;
    case EXIT_PROCESS_DEBUG_EVENT:
        printf("process exit: %lu\n", ev.u.ExitProcess.dwExitCode);
        return 0;
    }
    ContinueDebugEvent(ev.dwProcessId, ev.dwThreadId, DBG_CONTINUE);
}
```


## Malicious usage

**Attacker view** — **Technique — debugger control and process hollowing support (MITRE ATT&CK T1055.012 Process Hollowing).** `WaitForDebugEvent` is the function a debugger uses to wait for and take the debuggee's events (process start, DLL load, exception). An attacker can hold a process they created under debugger control and rewrite its memory at the right moment, so it can support techniques like process hollowing. Ordinary debuggers use it too, so context matters — which process is debugging whom.

**Defender view** — Sysmon Event ID 1 (ProcessCreate) where an unusual parent starts a child with a debug flag, and Event ID 10 (ProcessAccess) where it enters with debug rights. If the child process's image on disk and the code in memory do not match, that signals hollowing.

Defense — watch parent-child process relationships and memory-image mismatches in the EDR.
