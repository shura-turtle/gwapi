---
name: NtSetContextThread
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: >-
  The NT version of SetThreadContext. It rewrites a thread's registers — changing RIP can redirect the code path.
why_use: >-
  Used in thread hijacking research. Normally just use SetThreadContext.
related: [NtGetContextThread, NtResumeThread]
pitfalls:
  - "Documented alternative: SetThreadContext."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before use. ZwSetContextThread is the kernel-mode name and is identical in user mode."
keywords: [undocumented, ntdll, context, hijack]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtSetContextThread(
  HANDLE   ThreadHandle,
  PCONTEXT Context
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ThreadHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the target thread — obtained from NtOpenThread / OpenThread — it must be suspended |
| Context | <span class="sal sal-in">[in]</span> | PCONTEXT | The register values to set |

## Values

**[CONTEXT.ContextFlags (CONTEXT_*) Values →](/gwapi/en/api/ntsetcontextthread/values/)**

## Terms

### Handle details

A handle is a value Windows gives you — it is not the object itself. On this page —

- **`ThreadHandle`** — a thread handle. Obtained from: OpenThread. Access needed: only within the THREAD_* access you requested.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE), even if the numeric value happens to match.
- Close it when done — normally CloseHandle; RegCloseKey for registry keys, CloseServiceHandle for services, closesocket for sockets. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the file/process itself — just a number saying 'use this one'. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `NTSTATUS` | The status code returned by NT APIs. `0` = success (STATUS_SUCCESS); a negative value = error. It is not a Win32 error code |
| **Context** | All of a thread's CPU register values collected together. Used to see or change where a stopped thread is |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0xC0000022 STATUS_ACCESS_DENIED | Insufficient access. It may be a protected process or need a privilege |
| 0xC0000008 STATUS_INVALID_HANDLE | Wrong handle / already closed |

## Malicious usage

**Attacker view** — The NT version of SetThreadContext — a path for thread execution hijacking (T1055.003) while evading hooks (T1106). Redirecting the instruction pointer to injected code is the key step.

**Defender view** — ETW Threat Intelligence can record set-context from the kernel, and Sysmon 10 shows THREAD_SET_CONTEXT access. Combined with a thread running from private memory, this confirms the activity.

Defense — collect ETW-TI set-context events and alert on cross-process context changes.
