---
name: NtGetContextThread
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: >-
  The NT version of GetThreadContext. Reads a thread's registers (RIP, RSP, etc.).
why_use: >-
  Used in debuggers / injection (thread hijacking). Normally just GetThreadContext.
related: [NtSetContextThread, NtSuspendThread]
pitfalls:
  - "Documented alternative: GetThreadContext."
  - "Reading while the thread is running gives unstable values — suspend it first."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — verify against the phnt headers before using. ZwGetContextThread is the kernel-mode name and is the same in user mode."
keywords: [undocumented, ntdll, context, registers]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtGetContextThread(
  HANDLE   ThreadHandle,
  PCONTEXT Context
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ThreadHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the target thread — from NtOpenThread / OpenThread — normally suspended |
| Context | <span class="sal sal-inout">[in, out]</span> | PCONTEXT | Pass with ContextFlags set; the registers are written back here |

## Values

**[CONTEXT.ContextFlags (CONTEXT_*) Values →](/gwapi/en/api/ntgetcontextthread/values/)**

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`ThreadHandle`** — handle of the thread. Where you get it: OpenThread. Required rights: only within the requested THREAD_* access.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number matches, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the file/process itself — a number that says "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `NTSTATUS` | Status code returned by NT APIs. `0` = success (STATUS_SUCCESS); a negative number = error. Not the same as a Win32 error code |
| **Context** | All of a thread's CPU register values bundled together. Used to know/change where a suspended thread is |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0xC0000022 STATUS_ACCESS_DENIED | Insufficient access. May be a protected process / a privilege may be needed |
| 0xC0000008 STATUS_INVALID_HANDLE | Wrong handle / already closed |

## Malicious usage

**Attacker view** — The NT-layer version of GetThreadContext — calling it directly just to read registers for thread hijacking (T1055.003) while evading user-mode hooks (T1106). A process that is not a debugger reading another thread's context is itself a warning sign.

**Defender view** — It still shows up the same in kernel telemetry — ETW Threat Intelligence and THREAD_GET_CONTEXT in Sysmon 10's GrantedAccess. If NtSetContextThread and a resume follow, the hijacking chain is clear.

Defense — use kernel-level telemetry (ETW-TI, Sysmon 10) and watch context access regardless of API name.
