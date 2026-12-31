---
name: GetFileInformationByHandle
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Gets a file's details — size, times, attributes, file ID — all at once from an open file handle.
why_use: >-
  Taking it from a handle is more certain than looking it up by name — you get the details of exactly the file you opened, with no chance of the file being swapped in between. Also used to compare whether two files are the same by file ID.
related: [SetFileInformationByHandle, GetFileSizeEx, GetFileAttributesW, CreateFileW, CloseHandle]
pitfalls:
  - "Only nFileIndexHigh/Low + dwVolumeSerialNumber together identify a file. One alone is not enough."
  - "The times are UTC FILETIME. Convert to local before showing them."
  - "If you want the full range of types, GetFileInformationByHandleEx has more (stream, name, long ID)."
keywords: [file info, size, file ID, BY_HANDLE]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetFileInformationByHandle(
  HANDLE                       hFile,
  LPBY_HANDLE_FILE_INFORMATION lpFileInformation
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFile | <span class="sal sal-in">[in]</span> | HANDLE | Open file handle |
| lpFileInformation | <span class="sal sal-out">[out]</span> | LPBY_HANDLE_FILE_INFORMATION | Place where the result struct is written |

## Values

**[BY_HANDLE_FILE_INFORMATION fields, common FILE_ATTRIBUTE_* Values →](/gwapi/en/api/getfileinformationbyhandle/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the object itself — a number that says "use this one". Different types cannot be mixed even if the numbers match. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `FILETIME` | A 64-bit count of 100-nanosecond intervals (0.0000001 seconds) since 1601-01-01 00:00 UTC, split into `dwLowDateTime` + `dwHighDateTime`. Not meant for humans to read; good for comparing/storing |
| `BOOL` | `TRUE` (non-zero) = success, `FALSE` (0) = failure. On failure, check the reason with `GetLastError()` |
| **Hard link** | One file referred to by many names. nNumberOfLinks is that count |

## Return value

`TRUE` on success. `FALSE` + `GetLastError()` on failure.

## Example

```c
BY_HANDLE_FILE_INFORMATION info;
if (GetFileInformationByHandle(hFile, &info)) {
    LARGE_INTEGER sz;
    sz.HighPart = info.nFileSizeHigh; sz.LowPart = info.nFileSizeLow;
    printf("size=%lld links=%lu\n", sz.QuadPart, info.nNumberOfLinks);
}
```
