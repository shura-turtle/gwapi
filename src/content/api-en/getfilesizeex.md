---
name: GetFileSizeEx
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Asks the size of an open file in bytes. It returns a 64-bit value, so
  it is correct even for files larger than 4GB.
why_use: >-
  Ask this first to know how big a buffer you need to read a whole file.
  Also used for progress bars and checking file size.
related: [CreateFileW, ReadFile, SetFilePointerEx]
pitfalls:
  - "The size is asked from the handle the file was opened with. You cannot pass a path — open it with CreateFileW first."
  - "The old GetFileSize only returns 32-bit, so it is wrong for large files. Use the Ex version."
keywords: [size, file size, 64-bit]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetFileSizeEx(
  HANDLE         hFile,
  PLARGE_INTEGER lpFileSize
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFile | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the open file — from CreateFileW |
| lpFileSize | <span class="sal sal-out">[out]</span> | PLARGE_INTEGER | Place where the size (bytes) is returned. The 64-bit value is in the `QuadPart` field |





## Terms

### Handle details

A handle is a handle issued by Windows — not the object itself. On this page —

- **`hFile`** — handle of the file. Obtained from: CreateFileW. Access needed: only within the GENERIC_READ/GENERIC_WRITE requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected causes an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the file/process itself — a number that says "use this one". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `PLARGE_INTEGER` | Address of a 64-bit integer (LARGE_INTEGER) — for large numbers like file size and file pointer |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| `LARGE_INTEGER` | 64-bit integer. For large numbers such as file size and time |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure. It tends to fail on handles with no size, such as pipes.

## Example

```c
LARGE_INTEGER size;
if (GetFileSizeEx(h, &size)) {
    printf("size: %lld bytes\n", size.QuadPart);
}
```
