---
name: NtReleaseMutant
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Releases a mutex you own — the next waiting thread can enter. The NT version of ReleaseMutex."
why_use: "When you want to go through the NT layer. It also returns the previous count."
related: [NtCreateMutant, NtWaitForSingleObject]
pitfalls:
  - "Documented alternative: ReleaseMutex — it is documented; normally just use that."
  - "If a thread that is not the owner releases it, STATUS_MUTANT_NOT_OWNED (0xC0000046) — ERROR_NOT_OWNER in Win32."
  - "If it was acquired recursively (waited on multiple times), you must release it that many times before it is truly free."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before use. ZwReleaseMutant is the kernel-mode name and is identical in user mode (both point to the same stub in ntdll)."
keywords: [undocumented, ntdll, release mutant, mutex, unlock]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtReleaseMutant(
  HANDLE MutantHandle,
  PLONG  PreviousCount
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| MutantHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the mutex |
| PreviousCount | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PLONG | Writes back the count before the release (1 means this release frees it); NULL if you do not need it |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### PreviousCount — meaning

| Name | Hex | Meaning |
|---|---|---|
| `1` | `1` | Last ownership — once released, someone else can enter |
| `>1` | `>1` | Still held recursively — more releases are needed |

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the object itself — just a number saying 'use this one'. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `PLONG` | The address of a LONG variable — where the previous value is written back; NULL if you do not need it |
| `NTSTATUS` | The status code returned by NT APIs. 0 = success (STATUS_SUCCESS); a negative value (0xC.../0x8...) = error. It is not a Win32 error code — test it with NT_SUCCESS(status) |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Released |
| 0xC0000046 STATUS_MUTANT_NOT_OWNED | This thread is not the owner |
| 0xC0000008 STATUS_INVALID_HANDLE | Wrong handle |

## Example

```c
LONG prev;
NTSTATUS st = NtReleaseMutant(hMutex, &prev);
```
