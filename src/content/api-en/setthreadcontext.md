---
name: SetThreadContext
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Rewrites a thread's CPU registers. Change RIP and
  when the thread resumes, it starts running from where you pointed it.
why_use: >-
  Used in process hollowing to redirect a suspended process's entry point
  to your own code, and in debuggers to modify registers.
related: [GetThreadContext, SuspendThread, ResumeThread, CreateProcessW]
pitfalls:
  - "The thread must be suspended before you modify it. Modifying it while running will likely crash it."
  - "ContextFlags must include the parts you want to modify. Parts not included do not change."
keywords: [set context, modify register, rip, hollowing]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetThreadContext(
  HANDLE          hThread,
  const CONTEXT   *lpContext
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hThread | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the thread. `THREAD_SET_CONTEXT` access is required |
| lpContext | <span class="sal sal-in">[in]</span> | const CONTEXT* | The register values to write. The usual pattern: read first with GetThreadContext, modify what you want, write it back |

## Values

**[CONTEXT.ContextFlags (CONTEXT_*) Values →](/gwapi/en/api/setthreadcontext/values/)**

## Terms

### Handle details

A handle is a handle issued by Windows — it is not the object itself. On this page —

- **`hThread`** — handle of the thread. Where it comes from: CreateThread / OpenThread (NtOpenThread on NT). Required rights: must include `THREAD_SET_CONTEXT`.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the file/process itself — a number that says "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Access rights** | The rights requested when taking a handle. You cannot do more than you requested. Requesting only what you need makes success more likely |
| **Context** | All of a thread's CPU register values collected together. Used to see/change where a stopped thread is |

## Return value

On success `TRUE`. On failure `FALSE` + `GetLastError()`.

## Example

```c
CONTEXT ctx = {0};
ctx.ContextFlags = CONTEXT_FULL;
GetThreadContext(pi.hThread, &ctx);
ctx.Rip = (DWORD64)newEntry;   /* redirect the entry point */
SetThreadContext(pi.hThread, &ctx);
ResumeThread(pi.hThread);
```

## Malicious usage

**Attacker view** — The key step of thread execution hijacking (T1055.003) — redirect a suspended target thread's instruction pointer to injected code and resume it, and the code runs without creating a new thread. It is a way to evade Sysmon 8 (CreateRemoteThread).

**Defender view** — THREAD_SET_CONTEXT access in Sysmon 10, ETW Threat Intelligence set-context events, and a thread's start/current address landing in private executable memory. Legitimate software rarely changes another process's thread context.

Defense — monitor cross-process SetThreadContext with ETW-TI / EDR and alert on THREAD_SET_CONTEXT in Sysmon 10.
