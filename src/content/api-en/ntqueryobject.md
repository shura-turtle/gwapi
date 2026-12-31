---
name: NtQueryObject
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: >-
  Queries object information for a handle — type name, object name, handle count, etc.
why_use: >-
  Used to inspect handles and find named objects. There is no Win32 equivalent.
related: [NtQuerySystemInformation, NtDuplicateObject]
pitfalls:
  - "Querying the object name has a history of hanging on some handles — be careful."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before use. ZwQueryObject is the kernel-mode name and is identical in user mode."
keywords: [undocumented, ntdll, query object, handle]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtQueryObject(
  HANDLE                   Handle,
  OBJECT_INFORMATION_CLASS ObjectInformationClass,
  PVOID                    ObjectInformation,
  ULONG                    ObjectInformationLength,
  PULONG                   ReturnLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| Handle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the object to query — file/process/thread, anything works |
| ObjectInformationClass | <span class="sal sal-in">[in]</span> | OBJECT_INFORMATION_CLASS | 0 = basic, 1 = name, 2 = type |
| ObjectInformation | <span class="sal sal-out">[out]</span> | PVOID | Result buffer |
| ObjectInformationLength | <span class="sal sal-in">[in]</span> | ULONG | Buffer size |
| ReturnLength | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PULONG | The size actually needed |

## Values

**[ObjectInformationClass Values →](/gwapi/en/api/ntqueryobject/values/)**

## Terms

### Handle details

A handle is a value Windows gives you — it is not the object itself. On this page —

- **`Handle`** — a file handle. Obtained from: CreateFileW (NtCreateFile/NtOpenFile on the NT side). Access needed: only within the GENERIC_READ/GENERIC_WRITE requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE), even if the numeric value happens to match.
- Close it when done — normally CloseHandle; RegCloseKey for registry keys, CloseServiceHandle for services, closesocket for sockets. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the file/process itself — just a number saying 'use this one'. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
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
| 0xC0000008 STATUS_INVALID_HANDLE | Wrong handle / already closed |
