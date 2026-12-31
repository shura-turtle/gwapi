---
name: DebugActiveProcess
dll: kernel32.dll
header: debugapi.h
category: debug
status: documented
min_windows: Windows XP+
summary: >-
  Attaches to an already-running process as its debugger.
  Once attached, your program receives the debug events that happen in
  that process, such as exceptions, DLL loads, and new threads.
why_use: >-
  When writing a debugger there are two ways — starting the process
  yourself (CreateProcessW + the DEBUG_PROCESS flag) and attaching to
  one that is already running.
  This API is for the second way.
related: [DebugActiveProcessStop, WaitForDebugEvent, ContinueDebugEvent, CreateProcessW]
pitfalls:
  - "As soon as you attach, all of the target process's threads stop for a while. They only move again once you read the event with WaitForDebugEvent and allow it to continue with ContinueDebugEvent."
  - "If your debugger program closes, it normally kills the target process too. If you do not want it killed, call DebugSetProcessKillOnExit(FALSE) beforehand."
  - "Without permission you get ERROR_ACCESS_DENIED (5). Attaching to another user's / an admin process usually needs SeDebugPrivilege."
keywords: [debug, attach, attach debugger, DebugActiveProcessA]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL DebugActiveProcess(
  DWORD dwProcessId
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwProcessId | <span class="sal sal-in">[in]</span> | DWORD | The PID (number) of the process to attach to. Not a handle — you give just the number |

## Values

**[DEBUG_EVENT.dwDebugEventCode, ContinueDebugEvent dwContinueStatus, EXCEPTION_RECORD.ExceptionCode essentials Values →](/gwapi/en/api/debugactiveprocess/values/)**

## Terms

| Term | Explanation |
|---|---|
| **Debugger** | A program that can stop another program, step through it one step at a time, and look at its memory. For example x64dbg, WinDbg |
| **Attach** | A debugger attaching to an already-running process |
| **Debug event** | A report of something happening in the target — an exception occurring, a DLL loading, a new thread appearing, and so on |
| **PID** | Process ID, the number of each running program |
| `DWORD` | A 32-bit unsigned integer. Used for PIDs, flags, and sizes |
| `BOOL` | A true/false value. `TRUE` = success, `FALSE` = failure |

## Return value

On success `TRUE`. On failure `FALSE` + `GetLastError()`. If the PID does not exist you typically get `ERROR_INVALID_PARAMETER` (87); without permission, `ERROR_ACCESS_DENIED` (5).

## Example

```c
DWORD pid = 1234;   /* the target's PID */
if (!DebugActiveProcess(pid)) {
    printf("attach fail: %lu\n", GetLastError());
    return 1;
}
/* from now on, read events with WaitForDebugEvent */
DEBUG_EVENT ev;
while (WaitForDebugEvent(&ev, INFINITE)) {
    /* look at ev.dwDebugEventCode and do what is needed */
    ContinueDebugEvent(ev.dwProcessId, ev.dwThreadId, DBG_CONTINUE);
}
```


## Malicious usage

**Attacker view** — **Technique — Controlling a process by posing as a debugger (related to MITRE ATT&CK T1055 Process Injection, using T1622 in reverse).** Because `DebugActiveProcess` attaches to a running process as its debugger, whoever attached gains the right to read/write that process's memory and to stop/continue its threads. An attacker can use this to put code into another process, hold a security tool stopped, or read a process that holds credentials. Debugger rights are very powerful, so be careful about which processes are allowed to use this function.

**Defender view** — In Sysmon Event ID 10 (ProcessAccess), if GrantedAccess includes debug rights (such as PROCESS_ALL_ACCESS) and the target is a security tool or LSASS, that is a strong signal. Watch in your EDR for a process that is not a normal debugger attaching to another process.

Defense — Restrict SeDebugPrivilege to admin accounts only and monitor process access events.
