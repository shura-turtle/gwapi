---
name: NtTestAlert
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Checks whether your own thread has a pending alert/APC and, if so, executes it immediately. There is no Win32 equivalent."
why_use: "When you want to execute APCs without entering an alertable wait — used inside ntdll and in advanced code."
related: [NtAlertThread, NtDelayExecution, NtQueueApcThread]
pitfalls:
  - "Documented alternative: SleepEx(0, TRUE) — APCs can be executed the documented way."
  - "It has no parameters — it only checks your own thread."
  - "While an APC executes, your code can be called re-entrantly — watch out for reentrancy."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before use. ZwTestAlert is the kernel-mode name and is identical in user mode (both point to the same stub in ntdll)."
keywords: [undocumented, ntdll, test alert, apc]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtTestAlert(
  VOID
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| (none) | — | VOID | No parameters — it only checks the current thread |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Return status meaning

| Name | Hex | Meaning |
|---|---|---|
| `STATUS_SUCCESS` | `0x00000000` | No pending alert |
| `STATUS_ALERTED` | `0x00000101` | There was an alert and it has been executed |

## Terms

| Term | Explanation |
|---|---|
| `NTSTATUS` | The status code returned by NT APIs. 0 = success (STATUS_SUCCESS); a negative value (0xC.../0x8...) = error. It is not a Win32 error code — test it with NT_SUCCESS(status) |
| `APC` | Asynchronous Procedure Call — a callback invoked when the thread enters an alertable wait |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | No pending alert |
| 0x00000101 STATUS_ALERTED | Alert/APC executed |

## Example

```c
NTSTATUS st = NtTestAlert();
if (st == STATUS_ALERTED) {
    // pending APCs/alerts have been executed
}
```
