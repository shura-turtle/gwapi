---
name: ReplaceFileW
dll: kernel32.dll
header: winbase.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Replaces an existing file with a new one, optionally keeping a backup of the original — for atomic saves.
why_use: >-
  The temp-file-then-replace save pattern, so a crash mid-save cannot corrupt the original.
related: [MoveFileExW, CopyFileW, CreateFileW]
pitfalls:
  - "All three files must be on the same volume."
  - "The new file inherits some attributes/ACLs of the replaced file — results can surprise."
keywords: [replace, atomic save, backup, ReplaceFileA]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL ReplaceFileW(
  LPCWSTR lpReplacedFileName,
  LPCWSTR lpReplacementFileName,
  LPCWSTR lpBackupFileName,
  DWORD   dwReplaceFlags,
  LPVOID  lpExclude,
  LPVOID  lpReserved
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpReplacedFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | Original file being replaced |
| lpReplacementFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | New file taking its place (the temp file) |
| lpBackupFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | Name for the backup of the original; `NULL` if none |
| dwReplaceFlags | <span class="sal sal-in">[in]</span> | DWORD | `REPLACEFILE_*` flags; usually `0` |
| lpExclude | <span class="sal sal-reserved">[reserved]</span> | LPVOID | Must be `NULL` |
| lpReserved | <span class="sal sal-reserved">[reserved]</span> | LPVOID | Must be `NULL` |

## Values

**[dwReplaceFlags Values →](/gwapi/en/api/replacefilew/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295), common for sizes, flags, and error codes |
| `LPVOID` | Address of unspecified type — points at the struct/data you pass |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
if (!ReplaceFileW(L"C:\\data\\save.dat", L"C:\\data\\save.tmp",
                  L"C:\\data\\save.bak", 0, NULL, NULL))
    printf("fail: %lu\n", GetLastError());
```

## Malicious usage

**Attacker view** — It can swap a trusted file (config, DLL) for an attacker file for persistence/masquerading (T1036); the backup can also hide traces.

**Defender view** — Defense — watch system/config files with file-integrity monitoring.
