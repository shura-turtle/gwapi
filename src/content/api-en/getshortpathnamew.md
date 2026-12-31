---
name: GetShortPathNameW
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Converts a long file name to its short "8.3" form (for example `PROGRA~1`).
why_use: >-
  Passing paths with spaces to older programs/tools.
related: [GetFullPathNameW, GetFileAttributesW, SearchPathW]
pitfalls:
  - "The file must exist. If 8.3 names are disabled on the volume, you may get the long name back."
  - "If the buffer is too small, it returns the required size."
keywords: [short path, "8.3", GetShortPathNameA]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD GetShortPathNameW(
  LPCWSTR lpszLongPath,
  LPWSTR  lpszShortPath,
  DWORD   cchBuffer
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpszLongPath | <span class="sal sal-in">[in]</span> | LPCWSTR | The long path |
| lpszShortPath | <span class="sal sal-out">[out]</span> | LPWSTR | Buffer that receives the short path |
| cchBuffer | <span class="sal sal-in">[in]</span> | DWORD | Buffer size, in characters |

## Values

**[Return value Values →](/gwapi/en/api/getshortpathnamew/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |
| `LPWSTR` | Address of a writable Unicode buffer; the API writes into it |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295), common for sizes, flags, and error codes |

## Return value

On success, the short path length; the required size if the buffer is too small; `0` on failure.

## Example

```c
WCHAR shortPath[MAX_PATH];
if (GetShortPathNameW(L"C:\\Program Files\\app", shortPath, MAX_PATH))
    wprintf(L"%s\n", shortPath);
```

## Malicious usage

**Attacker view** — Short 8.3 names bypass path checks — if a blocklist holds only the long name, the `PROGRA~1` form slips through.

**Defender view** — Defense — expand short names back to long form before checking paths, and disable 8.3 names on the volume if possible.
