---
name: RemoveDirectoryW
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Deletes a folder. But the folder must be empty —
  if there are files inside, it will fail.
why_use: >-
  Cleaning up a temp folder you created, deleting a folder during install/uninstall.
  Delete the files inside first, then call this.
related: [CreateDirectoryW, DeleteFileW, FindFirstFileW]
pitfalls:
  - "If the folder is not empty it fails with ERROR_DIR_NOT_EMPTY (145) — clear the contents first."
  - "For a folder with the read-only attribute, you usually have to remove it first with SetFileAttributesW."
  - "You cannot delete a folder that is the current working directory."
keywords: [remove directory, delete folder, rmdir, RemoveDirectoryA]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL RemoveDirectoryW(
  LPCWSTR lpPathName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpPathName | <span class="sal sal-in">[in]</span> | LPCWSTR | Path of the folder to delete. For example `L"C:\\data\\temp"` |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Related error codes

| Name | Hex | Meaning |
|---|---|---|
| `ERROR_DIR_NOT_EMPTY` | `0x91 (145)` | Folder is not empty |
| `ERROR_FILE_NOT_FOUND` | `0x2 (2)` | Not found |
| `ERROR_ACCESS_DENIED` | `0x5 (5)` | Not permitted |
| `ERROR_CURRENT_DIRECTORY` | `0x10 (16)` | It is the current directory |

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it and does not modify it. The string must end with `\0` |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure. Most common failures — folder not empty (145), does not exist (`ERROR_FILE_NOT_FOUND` 2), no access (5).

## Example

```c
if (!RemoveDirectoryW(L"C:\\data\\temp")) {
    printf("fail: %lu\n", GetLastError());
}
```
