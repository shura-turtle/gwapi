---
name: FindNextFileW
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Gets the next file in a listing started with FindFirstFileW.
  One file per call; returns FALSE when there are no more.
why_use: >-
  Looping through all the files in a folder to list them.
  Always used together with FindFirstFileW.
related: [FindFirstFileW, GetFileAttributesW, CloseHandle]
pitfalls:
  - "Failing because the files ran out is not an error — if GetLastError() is ERROR_NO_MORE_FILES (18), that is the normal end."
  - "After the loop, close with FindClose, not CloseHandle."
  - "Don't forget to skip the '.' and '..' entries."
keywords: [find next, file list, loop, FindNextFileA, ERROR_NO_MORE_FILES]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL FindNextFileW(
  HANDLE             hFindFile,
  LPWIN32_FIND_DATAW lpFindFileData
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFindFile | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the search from FindFirstFileW |
| lpFindFileData | <span class="sal sal-out">[out]</span> | LPWIN32_FIND_DATAW | Filled in with the next file's name, size, and attributes |

## Values

**[FILE_ATTRIBUTE_* Values →](/gwapi/en/api/findnextfilew/values/)**

## Terms

### Handle details

A handle is a handle issued by Windows — not the object itself. On this page —

- **`hFindFile`** — handle of the file search. Obtained from: FindFirstFileW. Access needed: only within the access requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected causes an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the file/process itself — a number that says "use this one". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

`TRUE` if there is a next file. `FALSE` + `ERROR_NO_MORE_FILES` (18) when they run out — that is the normal end.

## Example

```c
WIN32_FIND_DATAW fd;
HANDLE h = FindFirstFileW(L"C:\\data\\*", &fd);
if (h == INVALID_HANDLE_VALUE) return 1;
do {
    if (wcscmp(fd.cFileName, L".") && wcscmp(fd.cFileName, L".."))
        printf("%ls\n", fd.cFileName);
} while (FindNextFileW(h, &fd));
FindClose(h);
```
