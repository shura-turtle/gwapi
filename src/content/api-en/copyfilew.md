---
name: CopyFileW
dll: kernel32.dll
header: winbase.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Makes an exact copy of a file in another location. The original file
  stays as it is.
why_use: >-
  Backups, duplicating files. MoveFileExW moves; this copies — that is
  the difference.
related: [MoveFileExW, DeleteFileW, CreateFileW]
pitfalls:
  - "With bFailIfExists TRUE and the file already there, it fails with ERROR_FILE_EXISTS (80). Pass FALSE to overwrite."
  - "Folders cannot be copied — only one file at a time. For a folder, copy the files inside one by one."
  - "With a large file you wait until it finishes — use CopyFileExW to show progress."
keywords: [copy, backup, CopyFileA]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CopyFileW(
  LPCWSTR lpExistingFileName,
  LPCWSTR lpNewFileName,
  BOOL    bFailIfExists
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpExistingFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | Path of the original file |
| lpNewFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | Path the copy goes to |
| bFailIfExists | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` = do not copy if the file exists (fails). `FALSE` = overwrite |

## Values

All values used on this page are collected here — no need to look elsewhere.

### Parameter values

| Name | Hex | Meaning |
|---|---|---|
| `bFailIfExists = TRUE` | `0x1` | Fail if it already exists |
| `bFailIfExists = FALSE` | `0x0` | Overwrite the existing file |
| `ERROR_FILE_EXISTS` | `0x50 (80)` | This error when bFailIfExists is TRUE and the file exists |

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it, never changes it. The string must end with `\0` |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
if (!CopyFileW(L"C:\\data\\save.dat", L"C:\\data\\save.bak", FALSE)) {
    printf("fail: %lu\n", GetLastError());
}
```

## Malicious usage

**Attacker view** — A file-copy API is used in the lateral-movement step of sending a payload to another machine and running it there (Lateral Tool Transfer, T1570). It also appears in copying itself into another folder to prepare persistence, and gathering collected data into a staging folder (T1074.001).

**Defender view** — New executable files appearing from an admin share (C$ and similar) in Sysmon Event 11 (FileCreate); combined with Security Events 5140/5145 (share access) it becomes clearer.

Defense — restrict admin-share access and inspect every new file arriving over a share.
