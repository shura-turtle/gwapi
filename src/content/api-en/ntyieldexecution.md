---
name: NtYieldExecution
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Gives your CPU time slice to another thread — saying 'I will rest for a moment, someone else go ahead'. Similar to SwitchToThread / YieldProcessor."
why_use: "When you are spin-waiting and want to give another thread a chance instead of wasting CPU."
related: [NtDelayExecution, NtGetCurrentProcessorNumber]
pitfalls:
  - "Documented alternative: SwitchToThread — it is documented, so normally just use that."
  - "If there is no other ready thread, it returns immediately having done nothing (STATUS_NO_YIELD_PERFORMED) — it does not sleep."
  - "Do not use a yield loop for work that waits a long time — using an event/wait is better."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before using it. ZwYieldExecution is the kernel-mode name and is identical in user mode (in ntdll both point to the same stub)."
keywords: [undocumented, ntdll, yield, switch thread]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtYieldExecution(
  VOID
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| (none) | — | VOID | It takes no parameters |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Return status

| Name | Hex | Meaning |
|---|---|---|
| `STATUS_SUCCESS` | `0x00000000` | It yielded to another thread |
| `STATUS_NO_YIELD_PERFORMED` | `0x40000024` | Nothing happened because there was no thread to yield to |

## Terms

| Term | Explanation |
|---|---|
| `NTSTATUS` | The status code returned by NT APIs. 0 = success (STATUS_SUCCESS), a negative value (0xC.../0x8...) = error. It is not the same as a Win32 error code — check it with NT_SUCCESS(status) |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Yielded |
| 0x40000024 STATUS_NO_YIELD_PERFORMED | No other ready thread |

## Example

```c
while (!readyFlag) {
    NtYieldExecution(); // yield the CPU to someone else and wait
}
```
