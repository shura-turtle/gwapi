---
name: NtCreateFile
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: >-
  The NT function underneath CreateFileW. Opens/creates a file/device. The difference is the path must be given in NT path form (\??\C:\...).
why_use: >-
  When you want to control details such as the NT path, device, and EAs. Normally just CreateFileW.
related: [NtOpenFile, NtReadFile]
pitfalls:
  - "Documented alternative: CreateFileW."
  - "UNICODE_STRING: Length (bytes, excluding null), MaximumLength, Buffer — prepare with RtlInitUnicodeString."
  - "Without SYNCHRONIZE access + FILE_SYNCHRONOUS_IO_NONALERT, later reads/writes can run into problems."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — verify against the phnt headers before using. ZwCreateFile is the kernel-mode name and is the same in user mode."
keywords: [undocumented, ntdll, create file, object_attributes, unicode_string]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtCreateFile(
  PHANDLE            FileHandle,
  ACCESS_MASK        DesiredAccess,
  POBJECT_ATTRIBUTES ObjectAttributes,
  PIO_STATUS_BLOCK   IoStatusBlock,
  PLARGE_INTEGER     AllocationSize,
  ULONG              FileAttributes,
  ULONG              ShareAccess,
  ULONG              CreateDisposition,
  ULONG              CreateOptions,
  PVOID              EaBuffer,
  ULONG              EaLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| FileHandle | <span class="sal sal-out">[out]</span> | PHANDLE | The opened file's handle is put here (OUT) |
| DesiredAccess | <span class="sal sal-in">[in]</span> | ACCESS_MASK | FILE_GENERIC_READ, etc. + do not forget to add SYNCHRONIZE |
| ObjectAttributes | <span class="sal sal-in">[in]</span> | POBJECT_ATTRIBUTES | OBJECT_ATTRIBUTES struct — bundles the name (UNICODE_STRING), root directory handle, and attributes. For beginners: prepare it with InitializeObjectAttributes(). ObjectName is a UNICODE_STRING NT path |
| IoStatusBlock | <span class="sal sal-out">[out]</span> | PIO_STATUS_BLOCK | Result details — the Information field says FILE_CREATED / FILE_OPENED, etc. |
| AllocationSize | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PLARGE_INTEGER | Normally NULL |
| FileAttributes | <span class="sal sal-in">[in]</span> | ULONG | FILE_ATTRIBUTE_NORMAL, etc. |
| ShareAccess | <span class="sal sal-in">[in]</span> | ULONG | FILE_SHARE_READ, etc. |
| CreateDisposition | <span class="sal sal-in">[in]</span> | ULONG | FILE_OPEN / FILE_CREATE / FILE_OVERWRITE_IF, etc. |
| CreateOptions | <span class="sal sal-in">[in]</span> | ULONG | FILE_SYNCHRONOUS_IO_NONALERT, etc. |
| EaBuffer / EaLength | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PVOID / ULONG | Extended attributes — normally NULL / 0 |

## Values

**[DesiredAccess (FILE_*), ShareAccess, CreateDisposition (FILE_*), CreateOptions (FILE_*), IoStatusBlock.Information Values →](/gwapi/en/api/ntcreatefile/values/)**

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`FileHandle`** — handle of the file. Where you get it: CreateFileW (for NT, NtCreateFile/NtOpenFile). Required rights: only within the GENERIC_READ/GENERIC_WRITE requested when opened.
- **`ObjectAttributes`** — handle of the object. Where you get it: the matching create/open API. Required rights: only within the rights requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number matches, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `PHANDLE` | Address (pointer) of the variable the handle will be put into. The API writes the new number there (OUT) |
| `ACCESS_MASK` | An integer bundling bits for the rights you request. Combine with OR, e.g. PROCESS_VM_READ \| PROCESS_QUERY_INFORMATION |
| `POBJECT_ATTRIBUTES` | Address of the struct that bundles an object's name and attributes in NT APIs. Prepare it with InitializeObjectAttributes() |
| `PIO_STATUS_BLOCK` | Address of the struct where NT I/O APIs write back the status and the number of bytes read/written |
| `PLARGE_INTEGER` | Address of a 64-bit integer (LARGE_INTEGER) — large numbers such as file size and file pointer |
| `ULONG` | 32-bit unsigned integer. Used in NT APIs in place of DWORD |
| `PVOID` | An address (pointer) that can point to any type |
| `NTSTATUS` | Status code returned by NT APIs. `0` = success (STATUS_SUCCESS); a negative number = error. Not the same as a Win32 error code |
| **Struct** | A form that groups related information. For example, PROCESS_INFORMATION contains a handle and a PID. Each field has its own meaning |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0xC0000022 STATUS_ACCESS_DENIED | Insufficient access. May be a protected process / a privilege may be needed |
| 0xC0000034 STATUS_OBJECT_NAME_NOT_FOUND | File does not exist |
| 0xC0000035 STATUS_OBJECT_NAME_COLLISION | Tried to create an existing file with FILE_CREATE |
