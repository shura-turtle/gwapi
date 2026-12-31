---
name: NtDuplicateObject
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: >-
  The NT version of DuplicateHandle. Copies a handle from one process into another.
why_use: >-
  Used in handle hijacking research and handle sharing. Normally just DuplicateHandle.
related: [NtClose, NtQueryObject]
pitfalls:
  - "Documented alternative: DuplicateHandle."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — verify against the phnt headers before using. ZwDuplicateObject is the kernel-mode name and is the same in user mode."
keywords: [undocumented, ntdll, duplicate handle]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtDuplicateObject(
  HANDLE      SourceProcessHandle,
  HANDLE      SourceHandle,
  HANDLE      TargetProcessHandle,
  PHANDLE     TargetHandle,
  ACCESS_MASK DesiredAccess,
  ULONG       HandleAttributes,
  ULONG       Options
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| SourceProcessHandle | <span class="sal sal-in">[in]</span> | HANDLE | Process where the handle originally lives |
| SourceHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the object to copy |
| TargetProcessHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the receiving process — from OpenProcess |
| TargetHandle | <span class="sal sal-out">[out]</span> | PHANDLE | The new copied handle is put here (OUT) |
| DesiredAccess | <span class="sal sal-in">[in]</span> | ACCESS_MASK | Access for the new handle — with DUPLICATE_SAME_ACCESS, same as the original |
| HandleAttributes | <span class="sal sal-in">[in]</span> | ULONG | OBJ_INHERIT, etc. |
| Options | <span class="sal sal-in">[in]</span> | ULONG | DUPLICATE_CLOSE_SOURCE (0x1) / DUPLICATE_SAME_ACCESS (0x2) |

## Values

All the values used on this page are gathered here — no need to look elsewhere.

### Options — DUPLICATE_* flags

| Name | Hex | Meaning |
|---|---|---|
| `DUPLICATE_CLOSE_SOURCE` | `0x00000001` | Close the source handle |
| `DUPLICATE_SAME_ACCESS` | `0x00000002` | Give the same access |
| `DUPLICATE_SAME_ATTRIBUTES` | `0x00000004` | Same attributes |

### Handle attribute flags

| Name | Hex | Meaning |
|---|---|---|
| `OBJ_INHERIT` | `0x00000002` | Child may inherit |
| `OBJ_PROTECT_CLOSE` | `0x00000001` | Do not allow closing |

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`SourceProcessHandle`** — handle of the process. Where you get it: OpenProcess / CreateProcessW (for NT, NtOpenProcess). Required rights: only within the requested PROCESS_* access — e.g. PROCESS_VM_READ to read.
- **`SourceHandle`** — handle of the object. Where you get it: the matching create/open API. Required rights: only within the rights requested when it was opened.
- **`TargetProcessHandle`** — handle of the process. Where you get it: OpenProcess. Required rights: only within the requested PROCESS_* access — e.g. PROCESS_VM_READ to read.
- **`TargetHandle`** — handle of the object. Where you get it: the matching create/open API. Required rights: only within the rights requested when it was opened.
- **`DesiredAccess`** — handle of the object. Where you get it: the matching create/open API. Required rights: only within the rights requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number matches, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the file/process itself — a number that says "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `PHANDLE` | Address (pointer) of the variable the handle will be put into. The API writes the new number there (OUT) |
| `ACCESS_MASK` | An integer bundling bits for the rights you request. Combine with OR, e.g. PROCESS_VM_READ \| PROCESS_QUERY_INFORMATION |
| `ULONG` | 32-bit unsigned integer. Used in NT APIs in place of DWORD |
| `NTSTATUS` | Status code returned by NT APIs. `0` = success (STATUS_SUCCESS); a negative number = error. Not the same as a Win32 error code |
| **Access rights** | The permissions you request when taking a handle. You cannot do more than you requested. Requesting only what you need makes success more likely |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0xC0000022 STATUS_ACCESS_DENIED | Insufficient access. May be a protected process / a privilege may be needed |
| 0xC0000008 STATUS_INVALID_HANDLE | Wrong handle / already closed |

## Malicious usage

**Attacker view** — As the NT form of DuplicateHandle, it is used to duplicate a handle from a lower level — part of the chain that duplicates an LSASS handle to extract credentials (T1003.001). The idea is to use the NT API directly to bypass Win32 API hooks (Native API, T1106).

**Defender view** — What a defender should look at — Sysmon Event 10 (ProcessAccess) records targeting lsass.exe, and processes enumerating handles.

Defense — enable Credential Guard and LSASS PPL, and use an EDR with kernel telemetry.
