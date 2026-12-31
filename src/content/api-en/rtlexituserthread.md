---
name: RtlExitUserThread
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Ends the current thread — when a thread start function returns, ntdll calls this. The helper underneath ExitThread."
why_use: "When you want to exit a thread directly from where you are. Normally, returning from the start function is the cleanest way."
related: [RtlCreateUserThread, NtTerminateThread]
pitfalls:
  - "Documented alternative: ExitThread — documented. Or returning from the thread function (best)."
  - "This function never returns — the thread ends. Objects on the stack do not get destructors called (careful with C++)."
  - "If it is the last thread, the process ends too."
  - "Undocumented: not officially guaranteed by Microsoft (some Rtl* functions are partially in winternl.h). There is no Zw* counterpart — this is not a syscall, just a user-mode helper in ntdll. Check the signature/struct against phnt."
keywords: [undocumented, ntdll, rtl, exit user thread, exit thread]
last_updated: "2026-12-30"
---

## Prototype

```c
VOID RtlExitUserThread(
  NTSTATUS ExitStatus
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ExitStatus | <span class="sal sal-in">[in]</span> | NTSTATUS | Thread exit code — can be read back with GetExitCodeThread |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### ExitStatus — examples

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0` | Ends normally |
| `other number` | `—` | Exit code you define |

## Terms

| Term | Explanation |
|---|---|
| `NTSTATUS` | Status code returned by NT APIs. 0 = success (STATUS_SUCCESS), a negative number (0xC.../0x8...) = error. Not the same as a Win32 error code — check with NT_SUCCESS(status) |

## Return value

| Value | Meaning |
|---|---|
| VOID | Never returns — the thread ends |

## Example

```c
// Exit directly from the middle of a thread
RtlExitUserThread(0);
// Code below this is never reached
```
