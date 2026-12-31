---
name: NtCallbackReturn
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Answers a user-mode callback the kernel called (e.g. a window procedure) and returns to the kernel. Not for a normal program to call directly — an internal part of the win32k callback mechanism."
why_use: "Worth knowing because you often see this function in reverse engineering / hooking. Not to call yourself."
related: [NtContinue, NtRaiseException]
pitfalls:
  - "Documented alternative: none — this is an internal system mechanism."
  - "Calling it outside a callback context causes a crash / unexpected behavior — do not call it directly."
  - "It does not return normally — the kernel continues from the original syscall location."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — verify against the phnt headers before using. ZwCallbackReturn is the kernel-mode name and is the same in user mode (in ntdll both point to the same stub)."
keywords: [undocumented, ntdll, callback return, win32k, kernel callback]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtCallbackReturn(
  PVOID    Result,
  ULONG    ResultLength,
  NTSTATUS Status
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| Result | <span class="sal sal-in">[in]</span> | PVOID | Address of the answer data to return to the kernel |
| ResultLength | <span class="sal sal-in">[in]</span> | ULONG | Answer data size (bytes) |
| Status | <span class="sal sal-in">[in]</span> | NTSTATUS | Callback result status code |

## Values

All the values used on this page are gathered here — no need to look elsewhere.

### Status — examples

| Name | Hex | Meaning |
|---|---|---|
| `STATUS_SUCCESS` | `0x00000000` | Callback succeeded |
| `STATUS_UNSUCCESSFUL` | `0xC0000001` | Callback failed |

## Terms

| Term | Explanation |
|---|---|
| `PVOID` | An address (pointer) that can point to any type |
| `ULONG` | 32-bit unsigned integer. Used in NT APIs in place of DWORD |
| `NTSTATUS` | Status code returned by NT APIs. 0 = success (STATUS_SUCCESS); a negative number (0xC.../0x8...) = error. Not the same as a Win32 error code — check with NT_SUCCESS(status) |

## Return value

| Value | Meaning |
|---|---|
| — | Does not return normally — the kernel continues from the original location. If it does return, it is usually an error status |

## Example

```c
// A normal program must not call this directly —
// it is only for understanding the mechanism where, after win32k calls
// a user callback, ntdll internally calls
// NtCallbackReturn(result, length, STATUS_SUCCESS) and returns to the kernel.
```
