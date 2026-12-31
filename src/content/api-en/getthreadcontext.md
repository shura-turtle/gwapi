---
name: GetThreadContext
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Reads a thread's CPU registers (RIP, RSP, RAX, and so on).
  You can tell which instruction the thread is at.
why_use: >-
  Used in debuggers, crash handlers, and to fix up the entry point in process hollowing.
  Normally you suspend the thread first, then read.
related: [SetThreadContext, SuspendThread, ResumeThread]
pitfalls:
  - "You have to set the CONTEXT structure's ContextFlags field first — it says what you want to read. CONTEXT_FULL / CONTEXT_CONTROL, and so on."
  - "Reading the context of a running thread is meaningless because the values keep changing. Suspend first."
  - "To read a 32-bit process from 64-bit, use Wow64GetThreadContext."
keywords: [context, register, rip, debugger]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetThreadContext(
  HANDLE    hThread,
  LPCONTEXT lpContext
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hThread | <span class="sal sal-in">[in]</span> | HANDLE | The thread handle. Needs `THREAD_GET_CONTEXT` access |
| lpContext | <span class="sal sal-inout">[in, out]</span> | LPCONTEXT | The CONTEXT structure the registers go into. `ContextFlags` must be filled in first |

## Values

**[CONTEXT.ContextFlags (CONTEXT_*) Values →](/gwapi/en/api/getthreadcontext/values/)**

## Terms

### Handle details

A handle is a handle given by Windows — it is not the thing itself. On this page —

- **`hThread`** — a thread handle. Where you get it: CreateThread / OpenThread (NtOpenThread for NT). Rights needed: must include `THREAD_GET_CONTEXT`.
- **Types can't be mixed** — giving a file handle where a process is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type won't work.
- Close it when you're done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the file/process itself — a number that says "I'll use this one". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Access rights** | The permissions you ask for when taking a handle. You can't do more than what you asked for. Asking only for what you need makes success more likely |
| **Context** | All of a thread's CPU register values bundled together. Used to know/change where a thread is while it's stopped |

## Return value

On success, `TRUE`, with the register values in the structure. On failure, `FALSE` + `GetLastError()`.

## Example

```c
CONTEXT ctx = {0};
ctx.ContextFlags = CONTEXT_FULL;
SuspendThread(t);
if (GetThreadContext(t, &ctx))
    printf("RIP = %p\n", (void*)ctx.Rip);
ResumeThread(t);
```

## Malicious usage

**Attacker view** — In thread execution hijacking (T1055.003), this is used to first read the target thread's registers (especially the instruction pointer) — only once you know where it's stopped can you redirect it to injected code with SetThreadContext. Debuggers also use this API normally.

**Defender view** — The suspicion isn't in reading the context itself but in the accompanying steps — access in Sysmon 10 requesting THREAD_GET_CONTEXT + THREAD_SET_CONTEXT + VM_WRITE together, and the suspend→context change→resume chain. ETW Threat Intelligence can see thread context access.

Defense — put an alert on cross-process access including THREAD_SET_CONTEXT (Sysmon 10), and look at the suspend/context/resume chain together.
