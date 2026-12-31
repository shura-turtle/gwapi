---
name: CreateDirectoryW
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Creates one new folder. It only creates a single level — if folders in
  the middle of the path are missing, it fails.
why_use: >-
  When a program needs a folder to store data, it creates it first. For
  example a log folder or a save folder.
related: [RemoveDirectoryW, CreateFileW, FindFirstFileW, GetFileAttributesW]
pitfalls:
  - "Trying to create C:\\a\\b\\c when a\\b does not exist fails. Create one level at a time — or use SHCreateDirectoryExW."
  - "If the folder already exists, ERROR_ALREADY_EXISTS (183). That is often actually fine, so check for it separately."
keywords: [directory, folder, create, mkdir, CreateDirectoryA]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CreateDirectoryW(
  LPCWSTR               lpPathName,
  LPSECURITY_ATTRIBUTES lpSecurityAttributes
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpPathName | <span class="sal sal-in">[in]</span> | LPCWSTR | Path of the folder to create |
| lpSecurityAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPSECURITY_ATTRIBUTES | Normally `NULL` |

## Values

**[FILE_ATTRIBUTE_* values →](/gwapi/en/api/createdirectoryw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it, never changes it. The string must end with `\0` |
| `LPSECURITY_ATTRIBUTES` | Address of a struct bundling security settings and whether the handle is passed to child processes. Normally just pass `NULL` |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **NULL** | The value 0, meaning "nothing / not supplied". As a pointer it points nowhere |

## Return value

`TRUE` on success. `FALSE` + `GetLastError()` on failure — `ERROR_ALREADY_EXISTS` (183) if it already exists.

## Example

```c
if (!CreateDirectoryW(L"C:\\data\\logs", NULL)) {
    if (GetLastError() != ERROR_ALREADY_EXISTS)
        printf("fail: %lu\n", GetLastError());
}
```
