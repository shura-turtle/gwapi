---
name: SearchPathW
dll: kernel32.dll
header: processenv.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Searches for a file name in a set of locations, in order, and returns the full path where it was found.
why_use: >-
  Finding where a helper program or DLL lives. For security, though, a full known path is better.
related: [GetFullPathNameW, GetSystemDirectoryW, LoadLibraryW]
pitfalls:
  - "With lpPath `NULL` it searches the app folder, current folder, System32, Windows, then PATH — the current folder is the dangerous one."
  - "Found does not mean trusted — it may be a file someone else planted."
keywords: [search path, PATH, find file, SearchPathA]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD SearchPathW(
  LPCWSTR lpPath,
  LPCWSTR lpFileName,
  LPCWSTR lpExtension,
  DWORD   nBufferLength,
  LPWSTR  lpBuffer,
  LPWSTR  *lpFilePart
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpPath | <span class="sal sal-in">[in]</span> | LPCWSTR | Folders to search (`;`-separated); `NULL` uses the default order |
| lpFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | File name to find |
| lpExtension | <span class="sal sal-in">[in]</span> | LPCWSTR | Extension to append if the name has none; `NULL` if not needed |
| nBufferLength | <span class="sal sal-in">[in]</span> | DWORD | Size of lpBuffer, in characters |
| lpBuffer | <span class="sal sal-out">[out]</span> | LPWSTR | Buffer that receives the full found path |
| lpFilePart | <span class="sal sal-out">[out]</span> | LPWSTR* | `NULL` if not needed; points at the file-name part |

## Values

**[Search order when lpPath is NULL Values →](/gwapi/en/api/searchpathw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295), common for sizes, flags, and error codes |
| `LPWSTR` | Address of a writable Unicode buffer; the API writes into it |
| `LPWSTR*` | Address of an LPWSTR — the API stores a pointer into a string |

## Return value

The path length if found; the required size if the buffer is too small; `0` + `GetLastError()` if not found or on failure.

## Example

```c
WCHAR found[MAX_PATH];
if (SearchPathW(NULL, L"notepad.exe", NULL, MAX_PATH, found, NULL))
    wprintf(L"%s\n", found);
```

## Malicious usage

**Attacker view** — Searching the current folder early enables DLL/binary planting (T1574.001 / T1574.002) — a fake file in the folder the user opened from is found first.

**Defender view** — Processes loading DLLs/executables from user folders such as Downloads.

Defense — use full known paths and keep the current directory out of the search.
