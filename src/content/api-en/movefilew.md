---
name: MoveFileW
dll: kernel32.dll
header: winbase.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  The plain rename/move for a file or folder — no flags.
why_use: >-
  Simple renames. For overwriting or crossing drives, use MoveFileExW.
related: [MoveFileExW, CopyFileW, DeleteFileW]
pitfalls:
  - "It fails if the destination exists — use MoveFileExW + MOVEFILE_REPLACE_EXISTING to overwrite."
  - "Files cannot move across drives; folders must stay on the same drive."
keywords: [move, rename, MoveFileA]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL MoveFileW(
  LPCWSTR lpExistingFileName,
  LPCWSTR lpNewFileName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpExistingFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | Current file/folder path |
| lpNewFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | New path/name |

## Values

**[Common errors Values →](/gwapi/en/api/movefilew/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
if (!MoveFileW(L"C:\\data\\a.txt", L"C:\\data\\b.txt"))
    printf("fail: %lu\n", GetLastError());
```

## Malicious usage

**Attacker view** — Ransomware uses rename APIs to give encrypted files new extensions (T1486), and attackers replace original files with their own to masquerade (T1036).

**Defender view** — Bursts of Sysmon Event 11 with 23/26, and many extensions changing at once.

Defense — alert on mass renames in the EDR and keep backup versioning on.
