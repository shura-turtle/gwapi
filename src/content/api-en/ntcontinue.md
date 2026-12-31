---
name: NtContinue
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Restores a thread's register state (CONTEXT) as specified and continues from there. Returning to the original code after an exception handler works this way."
why_use: "Used inside exception handling, debuggers, and hooking/instrumentation. A normal program rarely calls it directly."
related: [NtRaiseException, NtCallbackReturn, NtGetContextThread]
pitfalls:
  - "Documented alternative: none — SetThreadContext is for another thread. This is the only way to change your own thread's context and continue."
  - "A wrong CONTEXT crashes immediately — RIP/RSP must be correct to continue."
  - "On success this function does not return — it continues from the RIP location in the CONTEXT."
  - "With TestAlert=TRUE, pending APCs are executed first before continuing."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — verify against the phnt headers before using. ZwContinue is the kernel-mode name and is the same in user mode (in ntdll both point to the same stub)."
keywords: [undocumented, ntdll, continue, context, exception, register]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtContinue(
  PCONTEXT Context,
  BOOLEAN  TestAlert
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| Context | <span class="sal sal-in">[in]</span> | PCONTEXT | Register state to restore (CONTEXT struct) |
| TestAlert | <span class="sal sal-in">[in]</span> | BOOLEAN | If TRUE, execute pending APCs/alerts first, then continue |

## Values

All the values used on this page are gathered here — no need to look elsewhere.

### Important CONTEXT fields

| Name | Hex | Meaning |
|---|---|---|
| `ContextFlags` | `ULONG` | Which registers to load (CONTEXT_FULL, etc.) |
| `Rip` | `DWORD64` | Address of the instruction to continue at (x64) |
| `Rsp` | `DWORD64` | Stack pointer |
| `Rax..R15` | `DWORD64` | General-purpose registers |

## Terms

| Term | Explanation |
|---|---|
| `PCONTEXT` | Address of a CONTEXT struct — a snapshot-like bundle of the thread's registers (RIP, RSP, etc.) |
| `BOOLEAN` | 1-byte yes/no. Different from Win32 BOOL (4-byte) — TRUE=1, FALSE=0 |
| `NTSTATUS` | Status code returned by NT APIs. 0 = success (STATUS_SUCCESS); a negative number (0xC.../0x8...) = error. Not the same as a Win32 error code — check with NT_SUCCESS(status) |
| `APC` | Asynchronous Procedure Call — a callback invoked interruptingly when the thread enters an alertable wait |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| — | On success it does not return — it continues from CONTEXT.Rip |
| 0xC0000022 STATUS_ACCESS_DENIED | The context is invalid / an attempt to change a disallowed register |

## Example

```c
// Fixing registers inside an exception handler and continuing
// (if you modify the CONTEXT the handler received and return,
//  the system calls NtContinue automatically —
//  calling it directly is only for special cases like instrumentation)
```
