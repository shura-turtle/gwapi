---
name: SetFileInformationByHandle
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows Vista+
summary: >-
  Modifies file information through an open file handle — rename, delete on close, set size, change times/attributes, and so on.
why_use: >-
  Because it modifies through a handle rather than a name, it modifies exactly the file you opened. For example, marking a temp file with FileDispositionInfo makes it disappear automatically when closed.
related: [GetFileInformationByHandle, CreateFileW, DeleteFileW, MoveFileExW, CloseHandle]
pitfalls:
  - "Each class needs different access — DELETE (0x00010000) to delete, DELETE also to rename, and FILE_WRITE_ATTRIBUTES (0x0100) to change times. If you did not request it when opening the handle, you get ERROR_ACCESS_DENIED (5)."
  - "FileRenameInfo's FileName is not null-terminated — its length must be given in FileNameLength (bytes). The buffer size must also be the struct size plus the name length."
  - "Calling this with a get-only class (such as FileStandardInfo) fails. The settable ones are Basic/Rename/Disposition/Allocation/EndOfFile/IoPriorityHint and the Ex variants."
keywords: [rename by handle, delete on close, delete, rename]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetFileInformationByHandle(
  HANDLE                    hFile,
  FILE_INFO_BY_HANDLE_CLASS FileInformationClass,
  LPVOID                    lpFileInformation,
  DWORD                     dwBufferSize
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFile | <span class="sal sal-in">[in]</span> | HANDLE | Open file handle |
| FileInformationClass | <span class="sal sal-in">[in]</span> | FILE_INFO_BY_HANDLE_CLASS | Chooses what to modify (table below) |
| lpFileInformation | <span class="sal sal-in">[in]</span> | LPVOID | Address of the struct matching the class |
| dwBufferSize | <span class="sal sal-in">[in]</span> | DWORD | Size of the struct (bytes) |

## Values

**[FILE_INFO_BY_HANDLE_CLASS, required access Values →](/gwapi/en/api/setfileinformationbyhandle/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the object itself — a number that says "I will use this". Different types cannot be mixed even if the numbers match. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `LPVOID` | An address that can point to any type. Used this way because the struct differs per class |
| `DWORD` | 32-bit unsigned integer (0 – 4,294,967,295). Used for flags, sizes, and error codes |
| `BOOL` | `TRUE` (non-zero) = success, `FALSE` (0) = failure. On failure, check the reason with `GetLastError()` |

## Return value

On success `TRUE`. On failure `FALSE` + `GetLastError()`.

## Example

```c
/* mark so the file is deleted on close (for temp files) */
FILE_DISPOSITION_INFO fdi = { TRUE };
/* hFile must have been opened with DELETE access */
if (!SetFileInformationByHandle(hFile, FileDispositionInfo,
                                &fdi, sizeof(fdi)))
    printf("fail: %lu\n", GetLastError());
CloseHandle(hFile); /* the file is deleted now */
```
