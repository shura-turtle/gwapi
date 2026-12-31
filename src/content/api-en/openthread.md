---
name: OpenThread
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+ (Windows Server 2003+)
summary: >-
  The thread version of OpenProcess — give it a TID number and get a thread handle.
  You also have to ask at the same time for the access you need.
why_use: >-
  Used when you need a handle to suspend another process's thread, read its context,
  or queue an APC to it.
related: [OpenProcess, GetCurrentThreadId, SuspendThread, QueueUserAPC]
pitfalls:
  - "Ask only for the access you need — THREAD_SUSPEND_RESUME, THREAD_GET_CONTEXT, THREAD_SET_CONTEXT, and so on. THREAD_ALL_ACCESS often fails."
keywords: [open thread, tid, handle]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE OpenThread(
  DWORD dwDesiredAccess,
  BOOL  bInheritHandle,
  DWORD dwThreadId
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwDesiredAccess | <span class="sal sal-in">[in]</span> | DWORD | The access requested — e.g. `THREAD_SUSPEND_RESUME \| THREAD_GET_CONTEXT` |
| bInheritHandle | <span class="sal sal-in">[in]</span> | BOOL | Whether to pass it on to a child process. Normally `FALSE` |
| dwThreadId | <span class="sal sal-in">[in]</span> | DWORD | TID of the thread to open |

## Values

**[dwDesiredAccess (THREAD_*), Standard rights Values →](/gwapi/en/api/openthread/values/)**

## Terms

| Term | Explanation |
|---|---|
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| `HANDLE` | A handle given by Windows. It is not the file/process itself — it is a number saying "I will use this". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| **TID** | Thread ID, the number of each thread |
| **Context** | All of a thread's CPU register values collected together. Used to see/change where a thread is while it is stopped |
| **NULL** | The value 0, meaning nothing / not supplied. For a pointer, it points nowhere |

## Return value

A handle on success, `NULL` + `GetLastError()` on failure. `ERROR_ACCESS_DENIED` (5) if you do not have enough access.

## Example

```c
HANDLE t = OpenThread(THREAD_SUSPEND_RESUME, FALSE, tid);
if (t) { SuspendThread(t); ResumeThread(t); CloseHandle(t); }
```

## Malicious usage

**Attacker view** — Getting a handle to a thread is the preparatory step for APC injection (T1055.004) and thread hijacking (T1055.003) — only after opening it with THREAD_SET_CONTEXT / THREAD_SUSPEND_RESUME access do they go on to queue an APC or change the context.

**Defender view** — Because Sysmon has no dedicated event for thread access, defenders look at ETW Threat Intelligence and EDR thread-access telemetry. GrantedAccess containing SET_CONTEXT where the source is not a debugger is suspicious.

Defense — collect ETW-TI thread access events and alert specifically on SET_CONTEXT access.
