---
name: NtSetInformationFile
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: "Changes information about an open file — rename, mark for deletion, truncate, adjust times, and more, all in a single function. The info class decides what changes."
why_use: "Things Win32 cannot do — e.g. renaming directly from a handle (no path needed again), POSIX-style deletion with FileDispositionInformationEx, and setting the valid data length."
related: [NtQueryInformationFile, NtCreateFile, NtQueryDirectoryFile]
pitfalls:
  - "Documented alternative: depending on the job: MoveFileExW (rename), DeleteFileW / SetFileInformationByHandle (disposition, basic info, end-of-file) — SetFileInformationByHandle is documented and is a wrapper over this function."
  - "Not every class can be set — passing a query-only class fails with STATUS_INVALID_INFO_CLASS / ACCESS_DENIED."
  - "For rename (FileRenameInformation) you provide RootDirectory + FileName. FileNameLength is a byte count with no null. Set ReplaceIfExists=TRUE to replace an existing file."
  - "Marking for deletion (FileDispositionInformation) does not delete immediately — it deletes when all handles are closed. It must be opened with DELETE access."
  - "Truncating (FileEndOfFileInformation) really destroys data — it cannot be recovered."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before use. ZwSetInformationFile is the kernel-mode name and is identical in user mode (both point to the same stub in ntdll)."
keywords: [undocumented, ntdll, set file information, rename, delete disposition]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtSetInformationFile(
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
| FileHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the file/folder — must be opened with the needed access (DELETE to delete, FILE_WRITE_DATA to write, etc.) |
| IoStatusBlock | <span class="sal sal-out">[out]</span> | PIO_STATUS_BLOCK | Writes back the result details |
| FileInformation | <span class="sal sal-in">[in]</span> | PVOID | Address of the struct holding the value to set — the layout differs by class |
| Length | <span class="sal sal-in">[in]</span> | ULONG | Struct size (bytes) |
| FileInformationClass | <span class="sal sal-in">[in]</span> | FILE_INFORMATION_CLASS | What to change — see the values below |

## Values

**[FileInformationClass Values →](/gwapi/en/api/ntsetinformationfile/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the object itself — just a number saying 'use this one'. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `PIO_STATUS_BLOCK` | The address of the struct where an NT I/O API writes back the status (Status) and the number of bytes read/written (Information) |
| `PVOID` | An address (pointer) that can point to any type |
| `ULONG` | A 32-bit unsigned integer. NT APIs use it where Win32 uses DWORD |
| `NTSTATUS` | The status code returned by NT APIs. 0 = success (STATUS_SUCCESS); a negative value (0xC.../0x8...) = error. It is not a Win32 error code — test it with NT_SUCCESS(status) |
| `Struct` | A layout that groups related data together. Each field has its own meaning |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Changed |
| 0xC0000022 STATUS_ACCESS_DENIED | The needed access is missing / the file is read-only |
| 0xC0000003 STATUS_INVALID_INFO_CLASS | This class cannot be set |
| 0xC0000004 STATUS_INFO_LENGTH_MISMATCH | Struct size does not match |
| 0xC0000035 STATUS_OBJECT_NAME_COLLISION | The rename target already exists (ReplaceIfExists=FALSE) |
| 0xC0000101 STATUS_DIRECTORY_NOT_EMPTY | Cannot delete because the folder is not empty |

## Example

```c
// Marking the open file for deletion when it is closed
// (hFile must be opened with DELETE access)
FILE_DISPOSITION_INFORMATION disp = { TRUE };
IO_STATUS_BLOCK iosb;
NTSTATUS st = NtSetInformationFile(hFile, &iosb, &disp,
    sizeof(disp), FileDispositionInformation);
// the file disappears when the handle is closed
```
