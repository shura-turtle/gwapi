---
name: NtSetSystemTime
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Sets the system clock to a specified time. The NT function underneath SetSystemTime — it needs the admin privilege (SeSystemtimePrivilege)."
why_use: "When you want to go through the NT layer. It also returns the previous time."
related: [NtQuerySystemTime, NtAdjustPrivilegesToken]
pitfalls:
  - "Documented alternative: SetSystemTime — it is documented; normally just use that."
  - "SeSystemtimePrivilege must be enabled (even for admins it is usually disabled by default) — otherwise it fails with STATUS_PRIVILEGE_NOT_HELD."
  - "The time must be given in UTC — passing local time puts the clock off."
  - "Changing the system clock can affect logs, certificates, Kerberos, etc. — be careful."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before use. ZwSetSystemTime is the kernel-mode name and is identical in user mode (both point to the same stub in ntdll)."
keywords: [undocumented, ntdll, set system time, clock, set clock]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtSetSystemTime(
  PLARGE_INTEGER SystemTime,
  PLARGE_INTEGER PreviousTime
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| SystemTime | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PLARGE_INTEGER | The UTC time to set (100-ns units since 1601); NULL leaves it unchanged and just retrieves the previous time |
| PreviousTime | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PLARGE_INTEGER | Writes back the time before the change; NULL if you do not need it |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Required privilege

| Name | Hex | Meaning |
|---|---|---|
| `SeSystemtimePrivilege` | `12 (LUID)` | Must be present in the token and enabled |

## Terms

| Term | Explanation |
|---|---|
| `PLARGE_INTEGER` | The address of a 64-bit integer (LARGE_INTEGER) — for large numbers such as file sizes and times (100-ns units) |
| `NTSTATUS` | The status code returned by NT APIs. 0 = success (STATUS_SUCCESS); a negative value (0xC.../0x8...) = error. It is not a Win32 error code — test it with NT_SUCCESS(status) |
| `Privilege` | A special right (e.g. SeDebugPrivilege). It may be present in the token but is usable only when enabled |
| `Token` | The security token of a process/thread — it says who it is and what privileges it has |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Changed |
| 0xC0000061 STATUS_PRIVILEGE_NOT_HELD | SeSystemtimePrivilege is missing / not enabled |

## Example

```c
// First enable SeSystemtimePrivilege with NtAdjustPrivilegesToken
LARGE_INTEGER newTime, oldTime;
NtQuerySystemTime(&newTime);
newTime.QuadPart += 3600LL * 10000000LL; // move forward 1 hour
NTSTATUS st = NtSetSystemTime(&newTime, &oldTime);
```
