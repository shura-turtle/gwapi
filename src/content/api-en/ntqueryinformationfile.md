---
name: NtQueryInformationFile
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: "Queries information about an open file — size, times, file ID, stream list, etc. The info class decides what is asked."
why_use: "Things GetFileInformationByHandle does not provide — stream list, hard-link list, normalized path, processes using the file, etc."
related: [NtSetInformationFile, NtCreateFile, NtQueryVolumeInformationFile]
pitfalls:
  - "Documented alternative: GetFileInformationByHandle / GetFileInformationByHandleEx — documented, and covers almost all commonly used classes."
  - "If the buffer is too small it returns STATUS_BUFFER_OVERFLOW (0x80000005) / INFO_LENGTH_MISMATCH, and IoStatusBlock.Information usually holds the required size — enlarge it and call again."
  - "The path returned by FileNameInformation is volume-relative (\\folder\\file.txt form) — it has no drive letter."
  - "Times are in FILETIME form (100-ns units since 1601) — UTC, not local time."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before use. ZwQueryInformationFile is the kernel-mode name and is identical in user mode (both point to the same stub in ntdll)."
keywords: [undocumented, ntdll, query file information, file size, stream]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtQueryInformationFile(
  HANDLE                 FileHandle,
  PIO_STATUS_BLOCK       IoStatusBlock,
  PVOID                  FileInformation,
  ULONG                  Length,
  FILE_INFORMATION_CLASS FileInformationClass
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| FileHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the file/folder |
| IoStatusBlock | <span class="sal sal-out">[out]</span> | PIO_STATUS_BLOCK | Result — Information is the number of bytes actually written (or required) |
| FileInformation | <span class="sal sal-out">[out]</span> | PVOID | Buffer where the answer is placed — the struct layout differs by class |
| Length | <span class="sal sal-in">[in]</span> | ULONG | Buffer size (bytes) |
| FileInformationClass | <span class="sal sal-in">[in]</span> | FILE_INFORMATION_CLASS | What to ask — see the values below |

## Values

**[FileInformationClass Values →](/gwapi/en/api/ntqueryinformationfile/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the object itself — just a number saying 'use this one'. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `PIO_STATUS_BLOCK` | The address of the struct where an NT I/O API writes back the status (Status) and the number of bytes read/written (Information) |
| `PVOID` | An address (pointer) that can point to any type |
| `ULONG` | A 32-bit unsigned integer. NT APIs use it where Win32 uses DWORD |
| `NTSTATUS` | The status code returned by NT APIs. 0 = success (STATUS_SUCCESS); a negative value (0xC.../0x8...) = error. It is not a Win32 error code — test it with NT_SUCCESS(status) |
| `Buffer` | A memory area that temporarily holds data. Its size must be set in advance; if it is too small, STATUS_BUFFER_TOO_SMALL / INFO_LENGTH_MISMATCH is returned |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | The answer is in the buffer |
| 0x80000005 STATUS_BUFFER_OVERFLOW | Buffer too small — partial data may be included; enlarge it and call again |
| 0xC0000004 STATUS_INFO_LENGTH_MISMATCH | Buffer size does not match |
| 0xC0000003 STATUS_INVALID_INFO_CLASS | Invalid class / not available on this device |
| 0xC0000022 STATUS_ACCESS_DENIED | Insufficient access |

## Example

```c
FILE_STANDARD_INFORMATION std;
IO_STATUS_BLOCK iosb;
NTSTATUS st = NtQueryInformationFile(hFile, &iosb, &std,
    sizeof(std), FileStandardInformation);
if (NT_SUCCESS(st)) {
    // std.EndOfFile.QuadPart = file size (bytes)
    // std.NumberOfLinks, std.Directory
}
```
