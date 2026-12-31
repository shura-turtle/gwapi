---
name: NtReleaseSemaphore
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Returns a semaphore ticket — the count goes up and a waiting thread wakes. The NT version of ReleaseSemaphore."
why_use: "When you want to go through the NT layer. You can also return many tickets at once."
related: [NtCreateSemaphore, NtWaitForSingleObject]
pitfalls:
  - "Documented alternative: ReleaseSemaphore — it is documented; normally just use that."
  - "If the count would exceed MaximumCount, it fails with STATUS_SEMAPHORE_LIMIT_EXCEEDED (0xC0000047) and nothing changes."
  - "ReleaseCount cannot be 0 or negative."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before use. ZwReleaseSemaphore is the kernel-mode name and is identical in user mode (both point to the same stub in ntdll)."
keywords: [undocumented, ntdll, release semaphore]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtReleaseSemaphore(
  HANDLE SemaphoreHandle,
  LONG   ReleaseCount,
  PLONG  PreviousCount
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| SemaphoreHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the semaphore |
| ReleaseCount | <span class="sal sal-in">[in]</span> | LONG | Number of tickets to return (normally 1) |
| PreviousCount | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PLONG | Writes back the count before returning them; NULL if you do not need it |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### ReleaseCount — examples

| Name | Hex | Meaning |
|---|---|---|
| `1` | `1` | Normal — one finished, so one slot frees up |
| `N` | `N` | Opens N slots at once |

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the object itself — just a number saying 'use this one'. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `LONG` | A 32-bit signed integer |
| `PLONG` | The address of a LONG variable — where the previous value is written back; NULL if you do not need it |
| `NTSTATUS` | The status code returned by NT APIs. 0 = success (STATUS_SUCCESS); a negative value (0xC.../0x8...) = error. It is not a Win32 error code — test it with NT_SUCCESS(status) |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Returned |
| 0xC0000047 STATUS_SEMAPHORE_LIMIT_EXCEEDED | Would exceed MaximumCount |
| 0xC000000D STATUS_INVALID_PARAMETER | Invalid ReleaseCount |
| 0xC0000022 STATUS_ACCESS_DENIED | SEMAPHORE_MODIFY_STATE access is missing |

## Example

```c
LONG prev;
NTSTATUS st = NtReleaseSemaphore(hSem, 1, &prev);
```
