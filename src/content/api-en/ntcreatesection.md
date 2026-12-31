---
name: NtCreateSection
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: >-
  The NT version of CreateFileMappingW. Creates a section object (shared memory / file mapping).
why_use: >-
  Used in research for sharing a section between processes and creating image sections. Normally just CreateFileMappingW.
related: [NtMapViewOfSection]
pitfalls:
  - "Documented alternative: CreateFileMappingW."
  - "SEC_IMAGE is the form for loading an executable — important in loader research."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — verify against the phnt headers before using. ZwCreateSection is the kernel-mode name and is the same in user mode."
keywords: [undocumented, ntdll, section, file mapping]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtCreateSection(
  PHANDLE            SectionHandle,
  ACCESS_MASK        DesiredAccess,
  POBJECT_ATTRIBUTES ObjectAttributes,
  PLARGE_INTEGER     MaximumSize,
  ULONG              SectionPageProtection,
  ULONG              AllocationAttributes,
  HANDLE             FileHandle
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| SectionHandle | <span class="sal sal-out">[out]</span> | PHANDLE | Handle of the section you get back (OUT) |
| DesiredAccess | <span class="sal sal-in">[in]</span> | ACCESS_MASK | SECTION_MAP_READ / SECTION_MAP_WRITE / SECTION_MAP_EXECUTE |
| ObjectAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | POBJECT_ATTRIBUTES | OBJECT_ATTRIBUTES struct — bundles the name (UNICODE_STRING), root directory handle, and attributes. For beginners: prepare it with InitializeObjectAttributes(). Use only if you want to give it a name |
| MaximumSize | <span class="sal sal-in">[in]</span> | PLARGE_INTEGER | Section size |
| SectionPageProtection | <span class="sal sal-in">[in]</span> | ULONG | PAGE_READWRITE / PAGE_EXECUTE_READWRITE, etc. |
| AllocationAttributes | <span class="sal sal-in">[in]</span> | ULONG | SEC_COMMIT / SEC_IMAGE, etc. |
| FileHandle | <span class="sal sal-in">[in]</span> | HANDLE | If file-backed, the handle of the opened file — from CreateFileW; NULL if anonymous |

## Values

**[SectionPageProtection (PAGE_*), DesiredAccess (SECTION_*) Values →](/gwapi/en/api/ntcreatesection/values/)**

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`SectionHandle`** — handle of the object. Where you get it: the matching create/open API. Required rights: only within the rights requested when it was opened.
- **`ObjectAttributes`** — handle of the object. Where you get it: the matching create/open API. Required rights: only within the rights requested when it was opened.
- **`FileHandle`** — handle of the file. Where you get it: CreateFileW. Required rights: only within the GENERIC_READ/GENERIC_WRITE requested when opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number matches, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `PHANDLE` | Address (pointer) of the variable the handle will be put into. The API writes the new number there (OUT) |
| `ACCESS_MASK` | An integer bundling bits for the rights you request. Combine with OR, e.g. PROCESS_VM_READ \| PROCESS_QUERY_INFORMATION |
| `POBJECT_ATTRIBUTES` | Address of the struct that bundles an object's name and attributes in NT APIs. Prepare it with InitializeObjectAttributes() |
| `PLARGE_INTEGER` | Address of a 64-bit integer (LARGE_INTEGER) — large numbers such as file size and file pointer |
| `ULONG` | 32-bit unsigned integer. Used in NT APIs in place of DWORD |
| `HANDLE` | A handle given by Windows. Not the file/process itself — a number that says "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `NTSTATUS` | Status code returned by NT APIs. `0` = success (STATUS_SUCCESS); a negative number = error. Not the same as a Win32 error code |
| **Struct** | A form that groups related information. For example, PROCESS_INFORMATION contains a handle and a PID. Each field has its own meaning |
| **Section** | An object for sharing a piece of memory. Mapping a file like memory and sharing data between processes are done with this |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0xC0000022 STATUS_ACCESS_DENIED | Insufficient access. May be a protected process / a privilege may be needed |
| 0xC000000D STATUS_INVALID_PARAMETER | Some parameter is wrong |

## Malicious usage

**Attacker view** — As the native (NT) form of CreateFileMappingW, it is often called directly from a lower level in section-based injection (Process Injection, T1055). The idea is to use the NT API directly when you want to bypass hooks watching Win32 APIs (Native API, T1106). It is the start of the chain that puts a payload in a section and maps it in another process.

**Defender view** — What a defender should look at — Sysmon Event 10 (ProcessAccess) and 8 (CreateRemoteThread), and unsigned processes calling ntdll directly.

Defense — use an EDR with kernel-level telemetry; a user-mode hook alone is not enough.
