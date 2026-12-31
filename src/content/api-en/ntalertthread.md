---
name: NtAlertThread
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Sends an alert to a thread — if it is sleeping in an alertable wait, it wakes with STATUS_ALERTED. There is no direct Win32 equivalent."
why_use: "When you want to wake a thread in an alertable wait (SleepEx(TRUE), WaitForSingleObjectEx) from outside. Part of the APC mechanism."
related: [NtTestAlert, NtDelayExecution, NtQueueApcThread]
pitfalls:
  - "Documented alternative: there is no direct equivalent — in a normal program, setting an event to wake it is clearer."
  - "If the thread is not in an alertable wait, the alert stays pending and it wakes immediately on entering the next alertable wait — this can be unexpected behavior."
  - "THREAD_ALERT access is required."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — verify against the phnt headers before using. ZwAlertThread is the kernel-mode name and is the same in user mode (in ntdll both point to the same stub)."
keywords: [undocumented, ntdll, alert thread, wake]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtAlertThread(
  HANDLE ThreadHandle
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ThreadHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the thread to alert (must have THREAD_ALERT access) |

## Values

All the values used on this page are gathered here — no need to look elsewhere.

### Status the waiting thread receives

| Name | Hex | Meaning |
|---|---|---|
| `STATUS_ALERTED` | `0x00000101` | Woke from the wait because of an alert |

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the object itself — a number that says "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `NTSTATUS` | Status code returned by NT APIs. 0 = success (STATUS_SUCCESS); a negative number (0xC.../0x8...) = error. Not the same as a Win32 error code — check with NT_SUCCESS(status) |
| `APC` | Asynchronous Procedure Call — a callback invoked interruptingly when the thread enters an alertable wait |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Alert sent |
| 0xC0000022 STATUS_ACCESS_DENIED | No THREAD_ALERT access |
| 0xC0000008 STATUS_INVALID_HANDLE | Wrong handle |

## Example

```c
// wake another thread if it is sleeping in an alertable wait
NTSTATUS st = NtAlertThread(hThread);
```
