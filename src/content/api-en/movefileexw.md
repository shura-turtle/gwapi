---
name: MoveFileExW
dll: kernel32.dll
header: winbase.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Moves or renames a file (or folder). It can also move to a different drive.
why_use: >-
  Renaming, moving a downloaded file to its proper place, renaming a temp
  file to its final name — mainly used in the atomic-save pattern.
related: [CopyFileW, DeleteFileW, CreateFileW]
pitfalls:
  - "If a file already exists at the destination, it fails by default. Add MOVEFILE_REPLACE_EXISTING to replace it."
  - "Across drives it fails without MOVEFILE_COPY_ALLOWED."
  - "Moving an open file can give a sharing violation."
keywords: [move, rename, MoveFileW, MoveFileExA]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL MoveFileExW(
  LPCWSTR lpExistingFileName,
  LPCWSTR lpNewFileName,
  DWORD   dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpExistingFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | Current file/folder path |
| lpNewFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | New destination path/name |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `MOVEFILE_REPLACE_EXISTING` replaces an existing file, `MOVEFILE_COPY_ALLOWED` moves across drives, `MOVEFILE_WRITE_THROUGH` returns only once it is safely on disk |

## Values

All the values used on this page are gathered here — no need to look elsewhere.

### dwFlags — all MOVEFILE_* flags

| Name | Hex | Meaning |
|---|---|---|
| `MOVEFILE_REPLACE_EXISTING` | `0x00000001` | Replace an existing file |
| `MOVEFILE_COPY_ALLOWED` | `0x00000002` | If it is another drive, copy+delete |
| `MOVEFILE_DELAY_UNTIL_REBOOT` | `0x00000004` | Move only when the machine restarts (admin required) |
| `MOVEFILE_WRITE_THROUGH` | `0x00000008` | Return only after writing all the way to disk |
| `MOVEFILE_CREATE_HARDLINK` | `0x00000010` | Make it a hard link |
| `MOVEFILE_FAIL_IF_NOT_TRACKABLE` | `0x00000020` | Fail if link tracking is not possible |

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it, never changes it. The string must end with `\0` |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
/* rename the temp file to its final name (atomic save) */
if (!MoveFileExW(L"C:\\data\\save.tmp", L"C:\\data\\save.dat",
                 MOVEFILE_REPLACE_EXISTING | MOVEFILE_WRITE_THROUGH)) {
    printf("fail: %lu\n", GetLastError());
}
```

## Malicious usage

**Attacker view** — Ransomware uses moving/renaming files to give encrypted files a new extension (part of T1486). There is also replacing the original file with your own to impersonate it (Masquerading, T1036), and scheduling a move for reboot so it takes effect later.

**Defender view** — What a defender should look at — many Sysmon Event 11 (FileCreate) and 23/26 (FileDelete) pairs in sequence, and extensions all changing at once.

Defense — EDR-alert on bulk file renames and enable backup versioning.
