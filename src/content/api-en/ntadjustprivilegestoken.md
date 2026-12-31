---
name: NtAdjustPrivilegesToken
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Enables/disables privileges in a token — for example, you must enable SeDebugPrivilege before you can open other processes. The NT function underneath AdjustTokenPrivileges."
why_use: "When you want to go through the NT layer. It does not add new privileges — it only enables/disables ones already in the token."
related: [NtOpenProcessToken, NtQueryInformationToken]
pitfalls:
  - "Documented alternative: AdjustTokenPrivileges — documented; normally just use that."
  - "STATUS_NOT_ALL_ASSIGNED (0x106) comes back looking like success (it is NT_SUCCESS) — but it means some privileges were not obtained. Check carefully."
  - "You cannot enable a privilege that is not in the token — being admin does not mean you have every privilege."
  - "The token handle must be opened with TOKEN_ADJUST_PRIVILEGES access."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — verify against the phnt headers before using. ZwAdjustPrivilegesToken is the kernel-mode name and is the same in user mode (in ntdll both point to the same stub)."
keywords: [undocumented, ntdll, privilege, token, sedebug, enable]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtAdjustPrivilegesToken(
  HANDLE            TokenHandle,
  BOOLEAN           DisableAllPrivileges,
  PTOKEN_PRIVILEGES NewState,
  ULONG             BufferLength,
  PTOKEN_PRIVILEGES PreviousState,
  PULONG            ReturnLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| TokenHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the token (must have TOKEN_ADJUST_PRIVILEGES) |
| DisableAllPrivileges | <span class="sal sal-in">[in]</span> | BOOLEAN | If TRUE, disables everything and ignores NewState |
| NewState | <span class="sal sal-in">[in]</span> | PTOKEN_PRIVILEGES | List of privileges to enable/disable (LUID + attribute) |
| BufferLength | <span class="sal sal-in">[in]</span> | ULONG | Size of the PreviousState buffer; 0 if not needed |
| PreviousState | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PTOKEN_PRIVILEGES | The previous state is written back here; NULL if not needed |
| ReturnLength | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PULONG | Required size; NULL if not needed |

## Values

**[LUID_AND_ATTRIBUTES.Attributes, commonly used privilege LUIDs Values →](/gwapi/en/api/ntadjustprivilegestoken/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the object itself — a number that says "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `BOOLEAN` | 1-byte yes/no. Different from Win32 BOOL (4-byte) — TRUE=1, FALSE=0 |
| `ULONG` | 32-bit unsigned integer. Used in NT APIs in place of DWORD |
| `PULONG` | Address of a ULONG variable — for writing back the answer (OUT) |
| `NTSTATUS` | Status code returned by NT APIs. 0 = success (STATUS_SUCCESS); a negative number (0xC.../0x8...) = error. Not the same as a Win32 error code — check with NT_SUCCESS(status) |
| `Token` | The security credential of a process/thread — contains who it is and what privileges it has |
| `Privilege` | A special right (e.g. SeDebugPrivilege). It is in the token, but usable only when enabled |
| `Struct` | A form that groups related information. Each field has its own meaning |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Everything changed |
| 0x00000106 STATUS_NOT_ALL_ASSIGNED | Some privileges were not obtained — not success, beware |
| 0xC0000022 STATUS_ACCESS_DENIED | No TOKEN_ADJUST_PRIVILEGES access |

## Example

```c
// enabling SeDebugPrivilege (LUID 20)
TOKEN_PRIVILEGES tp;
tp.PrivilegeCount = 1;
tp.Privileges[0].Luid.LowPart = 20; // SeDebugPrivilege
tp.Privileges[0].Luid.HighPart = 0;
tp.Privileges[0].Attributes = SE_PRIVILEGE_ENABLED;
NTSTATUS st = NtAdjustPrivilegesToken(hToken, FALSE, &tp,
    0, NULL, NULL);
if (st == STATUS_NOT_ALL_ASSIGNED) { /* privilege not present */ }
```


## Malicious usage

**Attacker view** — This is the native (ntdll) version of AdjustTokenPrivileges, used to enable privileges such as SeDebugPrivilege while bypassing the Win32 layer (T1106 Native API, T1134). In principle, if an attacker enables a privilege while evading EDR hooks, they can go on to read LSASS memory and steal credentials (T1003.001), and steal tokens.

**Defender view** — Look at Security 4672 (Special Logon), 4673/4674 (use of a privileged object/service), and Sysmon 10 (ProcessAccess — the process opening LSASS). ETW-TI can also catch native API abuse.

Defense — enable LSA Protection (RunAsPPL) and Credential Guard, keep SeDebugPrivilege to admins only, and keep the EDR updated.
