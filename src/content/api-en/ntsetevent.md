---
name: NtSetEvent
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Puts an event into the signaled state — waiting threads wake up. The NT version of SetEvent."
why_use: "When you want to go through the NT layer. If you also want the previous state, this returns it (Win32 SetEvent does not)."
related: [NtCreateEvent, NtWaitForSingleObject]
pitfalls:
  - "Documented alternative: SetEvent — it is documented; normally just use that."
  - "A NotificationEvent (manual-reset) stays signaled after being set — you must clear it yourself with NtResetEvent / NtClearEvent."
  - "EVENT_MODIFY_STATE access is required — a handle with only SYNCHRONIZE cannot set it."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before use. ZwSetEvent is the kernel-mode name and is identical in user mode (both point to the same stub in ntdll)."
keywords: [undocumented, ntdll, set event, signal]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtSetEvent(
  HANDLE EventHandle,
  PLONG  PreviousState
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| EventHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the event |
| PreviousState | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PLONG | Writes back whether it was already signaled (1/0); NULL if you do not need it |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### PreviousState — returned value

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0` | Was not signaled before |
| `1` | `1` | Was already signaled |

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the object itself — just a number saying 'use this one'. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `PLONG` | The address of a LONG variable — where the previous value is written back; NULL if you do not need it |
| `NTSTATUS` | The status code returned by NT APIs. 0 = success (STATUS_SUCCESS); a negative value (0xC.../0x8...) = error. It is not a Win32 error code — test it with NT_SUCCESS(status) |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Signaled |
| 0xC0000008 STATUS_INVALID_HANDLE | Wrong handle / not an event |
| 0xC0000022 STATUS_ACCESS_DENIED | EVENT_MODIFY_STATE access is missing |

## Example

```c
LONG prev;
NTSTATUS st = NtSetEvent(hEvent, &prev);
// if prev == 0, you were the first to signal it
```
