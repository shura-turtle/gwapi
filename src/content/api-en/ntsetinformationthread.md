---
name: NtSetInformationThread
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Changes a thread's information/behavior — priority, affinity, name, hiding from the debugger, etc. The info class decides what changes."
why_use: "Things Win32 cannot do — ThreadHideFromDebugger (anti-debug), I/O priority, page priority, etc."
related: [NtQueryInformationThread, NtAlertThread, NtOpenThread]
pitfalls:
  - "Documented alternative: depending on the job: SetThreadPriority, SetThreadAffinityMask, SetThreadDescription (name) — the documented ways."
  - "ThreadHideFromDebugger (17) cannot be undone once set — the debugger no longer sees that thread's events."
  - "Not every class can be set — passing a query-only class fails. The buffer size must also match the class exactly."
  - "THREAD_SET_INFORMATION access is required."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before use. ZwSetInformationThread is the kernel-mode name and is identical in user mode (both point to the same stub in ntdll)."
keywords: [undocumented, ntdll, set thread information, hide from debugger, priority]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtSetInformationThread(
  HANDLE          ThreadHandle,
  THREADINFOCLASS ThreadInformationClass,
  PVOID           ThreadInformation,
  ULONG           ThreadInformationLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ThreadHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the thread (must include THREAD_SET_INFORMATION) |
| ThreadInformationClass | <span class="sal sal-in">[in]</span> | THREADINFOCLASS | What to change — see the values below |
| ThreadInformation | <span class="sal sal-in">[in]</span> | PVOID | Buffer/struct holding the value to set |
| ThreadInformationLength | <span class="sal sal-in">[in]</span> | ULONG | Buffer size (bytes) |

## Values

**[ThreadInformationClass Values →](/gwapi/en/api/ntsetinformationthread/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the object itself — just a number saying 'use this one'. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `PVOID` | An address (pointer) that can point to any type |
| `ULONG` | A 32-bit unsigned integer. NT APIs use it where Win32 uses DWORD |
| `NTSTATUS` | The status code returned by NT APIs. 0 = success (STATUS_SUCCESS); a negative value (0xC.../0x8...) = error. It is not a Win32 error code — test it with NT_SUCCESS(status) |
| `Struct` | A layout that groups related data together. Each field has its own meaning |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Changed |
| 0xC0000003 STATUS_INVALID_INFO_CLASS | Invalid class / a class that cannot be set |
| 0xC0000004 STATUS_INFO_LENGTH_MISMATCH | Buffer size does not match |
| 0xC0000022 STATUS_ACCESS_DENIED | Insufficient access |

## Example

```c
// Hiding the current thread from the debugger (anti-debug)
NTSTATUS st = NtSetInformationThread(NtCurrentThread(),
    ThreadHideFromDebugger, NULL, 0);
```
