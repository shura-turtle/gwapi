---
name: FindFirstFileW
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Starts listing the files in a folder. It returns the first file matching the pattern
  and gives you a search handle — get the following files with FindNextFileW.
why_use: >-
  Listing what files are in a folder, or finding files of one type such as *.txt.
  File explorers and backup tools build their listings with this.
related: [FindNextFileW, CreateDirectoryW, GetFileAttributesW, CloseHandle]
pitfalls:
  - "On failure it does not return NULL — it returns INVALID_HANDLE_VALUE. Same caution as CreateFileW."
  - "Close the resulting handle with FindClose, not CloseHandle."
  - "The list usually contains '.' and '..' entries — skip them."
  - "Check whether it is a folder by testing FILE_ATTRIBUTE_DIRECTORY in dwFileAttributes."
keywords: [find, list, folder, wildcard, FindFirstFileA, WIN32_FIND_DATA]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE FindFirstFileW(
  LPCWSTR            lpFileName,
  LPWIN32_FIND_DATAW lpFindFileData
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | Pattern to search for. For example `L"C:\\data\\*.txt"`, or `L"C:\\data\\*"` for everything |
| lpFindFileData | <span class="sal sal-out">[out]</span> | LPWIN32_FIND_DATAW | Filled in with the first file's details — name (`cFileName`), size, and attributes |

## Values

**[FILE_ATTRIBUTE_* Values →](/gwapi/en/api/findfirstfilew/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it and does not change it. The string must end with `\0` |
| `HANDLE` | A handle issued by Windows. Not the file/process itself — a number that says "use this one". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |

## Return value

A search handle on success, `INVALID_HANDLE_VALUE` + `GetLastError()` on failure. If no file matches, `ERROR_FILE_NOT_FOUND` (2).

## Example

```c
WIN32_FIND_DATAW fd;
HANDLE h = FindFirstFileW(L"C:\\data\\*.txt", &fd);
if (h == INVALID_HANDLE_VALUE) {
    printf("none: %lu\n", GetLastError());
    return 1;
}
do {
    printf("%ls\n", fd.cFileName);
} while (FindNextFileW(h, &fd));
FindClose(h);
```

## Malicious usage

**Attacker view** — Because this API lists the files in a folder, ransomware uses it as the main step for finding files to encrypt, and data thieves use it to look for interesting documents (File and Directory Discovery, T1083). This is reconnaissance of the environment before an attack begins.

**Defender view** — A process that is not a normal program sweeping broadly through user folders and network shares, and Security Event 4663 (if auditing is enabled). Do not judge on this alone; look at it together with the file changes that follow.

Defense — restrict file access following least privilege, and monitor share enumeration.
