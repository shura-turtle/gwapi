---
name: QueueUserAPC
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Puts a function into a thread's APC queue.
  When the thread enters an alertable wait, it runs that function.
why_use: >-
  The main API of the APC injection technique. Without opening a new thread,
  you can make your code run inside an existing thread.
related: [CreateRemoteThread, OpenThread, SuspendThread]
pitfalls:
  - "The APC only runs when the thread enters an alertable state (SleepEx, WaitForSingleObjectEx with TRUE). If it never does, it sits waiting in the queue — it may never run at all."
  - "The handle needs THREAD_SET_CONTEXT access."
  - "Early-bird APC is the pattern of queuing to a suspended process's main thread and then resuming it — it runs right at the start."
keywords: [apc, injection, queue, alertable]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD QueueUserAPC(
  PAPCFUNC  pfnAPC,
  HANDLE    hThread,
  ULONG_PTR dwData
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| pfnAPC | <span class="sal sal-in">[in]</span> | PAPCFUNC | The function you want to run — of the form `VOID CALLBACK Func(ULONG_PTR)`. It must be an address inside the target process |
| hThread | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the target thread — obtained from OpenThread / CreateThread |
| dwData | <span class="sal sal-in">[in]</span> | ULONG_PTR | One argument to pass to the function |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Required access

| Name | Hex | Meaning |
|---|---|---|
| `THREAD_SET_CONTEXT` | `0x0010` | This access is required in OpenThread |

## Terms

### Handle details

A handle is a value Windows gives you — it is not the object itself. On this page —

- **`pfnAPC`** — a process handle. Where it comes from: OpenProcess. Required rights: only within the PROCESS_* access requested — e.g. PROCESS_VM_READ for reading.
- **`hThread`** — a thread handle. Where it comes from: CreateThread. Required rights: only within the THREAD_* access requested.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when you are done — normally CloseHandle, RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the file/process itself — it is a number saying "I will use this". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `ULONG_PTR` | An integer the same size as a pointer (64-bit on 64-bit Windows) |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| **Callback** | Windows calling back a function you wrote when the time comes. You give the address, Windows calls it |
| **APC** | Asynchronous Procedure Call — putting a function into a thread's work queue. It runs only when the thread reaches an alertable wait |

## Return value

A non-zero value on success, `0` + `GetLastError()` on failure.

## Example

```c
/* queue an APC to the suspended child's main thread (early-bird) */
QueueUserAPC((PAPCFUNC)loadLibraryAddr, pi.hThread,
             (ULONG_PTR)remoteDllPath);
ResumeThread(pi.hThread);
```

## Malicious usage

**Attacker view** — The main API of APC injection (T1055.004) — it queues a function into the target thread's APC queue and makes that function run when the thread enters an alertable wait. Because it does not open a new thread like CreateRemoteThread, it is used as a way to avoid showing up in Sysmon 8. Early-bird APC queues to the main thread of a suspended process and then resumes it.

**Defender view** — Access including THREAD_SET_CONTEXT / VM_WRITE in Sysmon 10, EDR APC queue telemetry, and ETW Threat Intelligence queue-APC events. Code running from private memory inside the target without a new thread appearing is also a signal.

Defense — enable ETW Threat Intelligence / EDR APC telemetry and alert on cross-process APC queuing.
