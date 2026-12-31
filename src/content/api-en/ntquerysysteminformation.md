---
name: NtQuerySystemInformation
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: >-
  Queries system-wide information — process list, handle list, module list, code integrity, etc. The struct changes depending on the info class.
why_use: >-
  Mainly used for process/handle enumeration and anti-cheat/EDR research. Win32 only has partial equivalents (Toolhelp, EnumProcesses).
related: [NtQueryInformationProcess, NtQueryObject]
pitfalls:
  - "A too-small buffer gives STATUS_INFO_LENGTH_MISMATCH — checking ReturnLength and calling again with a bigger buffer is the standard pattern for this API."
  - "Struct layouts change between versions — check against phnt."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before use. ZwQuerySystemInformation is the kernel-mode name and is identical in user mode."
keywords: [undocumented, ntdll, system information, enumeration]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtQuerySystemInformation(
  SYSTEM_INFORMATION_CLASS SystemInformationClass,
  PVOID                    SystemInformation,
  ULONG                    SystemInformationLength,
  PULONG                   ReturnLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| SystemInformationClass | <span class="sal sal-in">[in]</span> | SYSTEM_INFORMATION_CLASS | 5 = SystemProcessInformation, 16 = SystemHandleInformation, 11 = SystemModuleInformation |
| SystemInformation | <span class="sal sal-out">[out]</span> | PVOID | Result buffer |
| SystemInformationLength | <span class="sal sal-in">[in]</span> | ULONG | Buffer size |
| ReturnLength | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PULONG | The size actually needed |

## Values

**[SystemInformationClass Values →](/gwapi/en/api/ntquerysysteminformation/values/)**

## Terms

| Term | Explanation |
|---|---|
| `PVOID` | An address (pointer) that can point to any type |
| `ULONG` | A 32-bit unsigned integer. NT APIs use it where Win32 uses DWORD |
| `PULONG` | The address of a ULONG variable — where the result is written |
| `NTSTATUS` | The status code returned by NT APIs. `0` = success (STATUS_SUCCESS); a negative value = error. It is not a Win32 error code |
| **Buffer** | A memory area that temporarily holds data. Its size must be set in advance; if it is too small, data is truncated or overflows |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0xC0000004 STATUS_INFO_LENGTH_MISMATCH | Buffer size does not match. Check ReturnLength and call again |
| 0xC0000022 STATUS_ACCESS_DENIED | Insufficient access. It may be a protected process or need a privilege |
| 0xC000000D STATUS_INVALID_PARAMETER | One of the parameters is wrong |

## Malicious usage

**Attacker view** — This NT API for querying system-wide information (process list, handle list, etc.) is used at the discovery stage (System Information Discovery, T1082 / Process Discovery, T1057). Inspecting the handle list to find who holds a handle to LSASS and duplicating it is also a key step in a credential-theft technique (T1003.001).

**Defender view** — Unsigned processes doing extensive process/handle enumeration, followed by Sysmon Event 10 (ProcessAccess) targeting lsass.

Defense — enable Credential Guard and restrict handle-enumeration tools with application control.
