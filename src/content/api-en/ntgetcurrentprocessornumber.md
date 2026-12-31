---
name: NtGetCurrentProcessorNumber
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: Windows Server 2003+ (NT 5.2+)
summary: "Returns the number of the CPU core the current thread is running on. The NT version of GetCurrentProcessorNumber."
why_use: "When using per-CPU data structures or measuring performance and you want to know which core you are on."
related: [NtYieldExecution, NtQueryPerformanceCounter]
pitfalls:
  - "Documented alternative: GetCurrentProcessorNumber / GetCurrentProcessorNumberEx (includes the group) — documented; normally just use those."
  - "This number can go stale immediately — the thread can move to another core. Use it only as a hint."
  - "With processor groups (more than 64 cores) the group number is not included — you need the Ex version."
  - "Not an NTSTATUS — it returns a ULONG number directly."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — verify against the phnt headers before using. ZwGetCurrentProcessorNumber is the kernel-mode name and is the same in user mode (in ntdll both point to the same stub)."
keywords: [undocumented, ntdll, processor number, cpu core]
last_updated: "2026-12-30"
---

## Prototype

```c
ULONG NtGetCurrentProcessorNumber(
  VOID
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| (none) | — | VOID | No parameters |

## Values

All the values used on this page are gathered here — no need to look elsewhere.

### Return value

| Name | Hex | Meaning |
|---|---|---|
| `0..N-1` | `ULONG` | Current CPU core number (within the group) |

## Terms

| Term | Explanation |
|---|---|
| `ULONG` | 32-bit unsigned integer. Used in NT APIs in place of DWORD |

## Return value

| Value | Meaning |
|---|---|
| ULONG | Current core number — no error |

## Example

```c
ULONG cpu = NtGetCurrentProcessorNumber();
// cpu is only a hint — it can change by the next instruction
```
