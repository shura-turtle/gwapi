---
name: GetFullPathNameW
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Turns a relative path (for example `..\save.dat`) into a full path by merging it with the current directory.
why_use: >-
  Showing full paths in logs, and knowing the real location before opening a file.
related: [GetCurrentDirectoryW, SearchPathW, GetShortPathNameW]
pitfalls:
  - "It does not check the file exists — it only merges text. It does not resolve symlinks either."
  - "If the buffer is too small it returns the needed size — call again with that size."
keywords: [full path, relative, absolute, canonical, GetFullPathNameA]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD GetFullPathNameW(
  LPCWSTR lpFileName,
  DWORD   nBufferLength,
  LPWSTR  lpBuffer,
  LPWSTR  *lpFilePart
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | Path to convert |
| nBufferLength | <span class="sal sal-in">[in]</span> | DWORD | Size of lpBuffer, in characters |
| lpBuffer | <span class="sal sal-out">[out]</span> | LPWSTR | Buffer that receives the full path |
| lpFilePart | <span class="sal sal-out">[out]</span> | LPWSTR* | `NULL` if not needed; otherwise points at the file-name part |

## Values

**[Return value Values →](/gwapi/en/api/getfullpathnamew/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295), common for sizes, flags, and error codes |
| `LPWSTR` | Address of a writable Unicode buffer; the API writes into it |
| `LPWSTR*` | Address of an LPWSTR — the API stores a pointer into a string |

## Return value

On success, the path length in characters (without `\0`). If the buffer is too small, the required size. `0` on failure.

## Example

```c
WCHAR full[MAX_PATH];
DWORD n = GetFullPathNameW(L"..\\save.dat", MAX_PATH, full, NULL);
if (n && n < MAX_PATH) wprintf(L"%s\n", full);
```

## Malicious usage

**Attacker view** — Attackers use `..` paths against programs that canonicalise with this API and then check, hoping the checked path differs from the opened one; symlinks can also redirect the result elsewhere.

**Defender view** — Defense — after canonicalising, verify the path really sits under the allowed folder, and account for symlinks.
