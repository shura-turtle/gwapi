---
name: NtOpenFile
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: >-
  Opens an existing file/device by NT path. A simplified form of NtCreateFile.
why_use: >-
  When you want to open a device / NT path. Normally just use CreateFileW (OPEN_EXISTING).
related: [NtCreateFile, NtReadFile]
pitfalls:
  - "Documented alternative: CreateFileW."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before use. ZwOpenFile is the kernel-mode name and is identical in user mode."
keywords: [undocumented, ntdll, open file]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtOpenFile(
  PHANDLE            FileHandle,
  ACCESS_MASK        DesiredAccess,
  POBJECT_ATTRIBUTES ObjectAttributes,
  PIO_STATUS_BLOCK   IoStatusBlock,
  ULONG              ShareAccess,
  ULONG              OpenOptions
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| FileHandle | <span class="sal sal-out">[out]</span> | PHANDLE | The handle of the opened file is placed here (OUT) |
| DesiredAccess | <span class="sal sal-in">[in]</span> | ACCESS_MASK | FILE_GENERIC_READ etc. |
| ObjectAttributes | <span class="sal sal-in">[in]</span> | POBJECT_ATTRIBUTES | An OBJECT_ATTRIBUTES struct — it bundles the name (UNICODE_STRING), a root-directory handle, and attributes. For beginners: prepare it with InitializeObjectAttributes() |
| IoStatusBlock | <span class="sal sal-out">[out]</span> | PIO_STATUS_BLOCK | Result details |
| ShareAccess | <span class="sal sal-in">[in]</span> | ULONG | FILE_SHARE_* |
| OpenOptions | <span class="sal sal-in">[in]</span> | ULONG | FILE_SYNCHRONOUS_IO_NONALERT etc. |

## Values

**[DesiredAccess (FILE_*), ShareAccess, CreateDisposition (FILE_*), CreateOptions (FILE_*), IoStatusBlock.Information Values →](/gwapi/en/api/ntopenfile/values/)**

## Terms

### Handle details

A handle is a value Windows gives you — it is not the object itself. On this page —

- **`FileHandle`** — a file handle. Obtained from: CreateFileW (NtCreateFile/NtOpenFile on the NT side). Access needed: only within the GENERIC_READ/GENERIC_WRITE requested when it was opened.
- **`ObjectAttributes`** — an object handle. Obtained from: the relevant create/open API. Access needed: only within the access requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE), even if the numeric value happens to match.
- Close it when done — normally CloseHandle; RegCloseKey for registry keys, CloseServiceHandle for services, closesocket for sockets. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `PHANDLE` | The address (pointer) of the variable that receives the handle. The API writes the new value there (OUT) |
| `ACCESS_MASK` | An integer made of bits saying what access you are requesting. Combine them with OR, e.g. PROCESS_VM_READ | PROCESS_QUERY_INFORMATION |
| `POBJECT_ATTRIBUTES` | The address of the struct that bundles an object name and attributes for NT APIs. Prepare it with InitializeObjectAttributes() |
| `PIO_STATUS_BLOCK` | The address of the struct where an NT I/O API writes back the status and the number of bytes read/written |
| `ULONG` | A 32-bit unsigned integer. NT APIs use it where Win32 uses DWORD |
| `NTSTATUS` | The status code returned by NT APIs. `0` = success (STATUS_SUCCESS); a negative value = error. It is not a Win32 error code |
| **Struct** | A layout that groups related data together. For example, PROCESS_INFORMATION contains a handle and a PID. Each field has its own meaning |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0xC0000022 STATUS_ACCESS_DENIED | Insufficient access. It may be a protected process or need a privilege |
| 0xC0000034 STATUS_OBJECT_NAME_NOT_FOUND | The file does not exist |
