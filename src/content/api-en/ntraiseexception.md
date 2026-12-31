---
name: NtRaiseException
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Raises an exception yourself — throwing an exception from software rather than from a hardware fault. The NT function underneath RaiseException."
why_use: "When you want full control over the exception record and context. It is the basis of the SEH mechanism."
related: [NtContinue, NtCallbackReturn]
pitfalls:
  - "Documented alternative: RaiseException — it is documented; normally just use that."
  - "With FirstChance=TRUE the debugger sees it first — before the handlers."
  - "If a handler returns EXCEPTION_CONTINUE_EXECUTION, this function returns with STATUS_SUCCESS. With no handler, the process usually dies."
  - "ExceptionCode is in NTSTATUS form — the same as Win32 exception codes (0xC0000005 = access violation, etc.)."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before use. ZwRaiseException is the kernel-mode name and is identical in user mode (both point to the same stub in ntdll)."
keywords: [undocumented, ntdll, raise exception, seh]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtRaiseException(
  PEXCEPTION_RECORD ExceptionRecord,
  PCONTEXT          Context,
  BOOLEAN           FirstChance
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ExceptionRecord | <span class="sal sal-in">[in]</span> | PEXCEPTION_RECORD | Exception details — code, flags, parameters |
| Context | <span class="sal sal-in">[in]</span> | PCONTEXT | Register state at the point where the exception occurred |
| FirstChance | <span class="sal sal-in">[in]</span> | BOOLEAN | TRUE notifies the debugger first |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### EXCEPTION_RECORD fields

| Name | Hex | Meaning |
|---|---|---|
| `ExceptionCode` | `NTSTATUS` | E.g. 0xC0000005 access violation, 0xE06D7363 C++ exception |
| `ExceptionFlags` | `ULONG` | EXCEPTION_NONCONTINUABLE (0x1) means execution cannot continue |
| `ExceptionAddress` | `PVOID` | Address where it occurred |
| `NumberParameters / ExceptionInformation[]` | `ULONG / ULONG_PTR[]` | Extra parameters (at most 15) |

## Terms

| Term | Explanation |
|---|---|
| `PCONTEXT` | The address of a CONTEXT struct — a thread's registers (RIP, RSP, etc.) collected like a snapshot |
| `BOOLEAN` | A 1-byte true/false value. Unlike Win32 BOOL (4-byte) — TRUE=1, FALSE=0 |
| `NTSTATUS` | The status code returned by NT APIs. 0 = success (STATUS_SUCCESS); a negative value (0xC.../0x8...) = error. It is not a Win32 error code — test it with NT_SUCCESS(status) |
| `Struct` | A layout that groups related data together. Each field has its own meaning |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | A handler dealt with it and allowed execution to continue |
| 0xC0000025 STATUS_NONCONTINUABLE_EXCEPTION | Tried to continue a noncontinuable exception |

## Example

```c
EXCEPTION_RECORD rec = {0};
rec.ExceptionCode = 0xE0000001; // custom code
CONTEXT ctx = {0};
ctx.ContextFlags = CONTEXT_FULL;
RtlCaptureContext(&ctx);
NTSTATUS st = NtRaiseException(&rec, &ctx, TRUE);
```
