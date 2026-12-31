---
name: DeleteFileW
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Deletes a file. It does not go to the Recycle Bin — it disappears straight away.
why_use: >-
  Cleaning up temp files, deleting data you no longer need. To delete a folder this is not the one —
  you have to use RemoveDirectoryW.
related: [CreateFileW, MoveFileExW, CopyFileW, RemoveDirectoryW]
pitfalls:
  - "You cannot delete a file another program has open — you get ERROR_SHARING_VIOLATION (32). It can also be that you forgot to close your own handle."
  - "You cannot delete a file with the read-only attribute — first remove the attribute with SetFileAttributesW."
  - "Because it does not go to the Recycle Bin, you cannot get it back. Check the path carefully before calling."
keywords: [delete, remove, file, DeleteFileA]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL DeleteFileW(
  LPCWSTR lpFileName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | The path of the file to delete (Unicode) |

## Values

All the values used on this page are gathered here — there is no need to look elsewhere.

### Related error codes

| Name | Hex | Meaning |
|---|---|---|
| `ERROR_FILE_NOT_FOUND` | `0x2 (2)` | File not found |
| `ERROR_ACCESS_DENIED` | `0x5 (5)` | Not permitted (read-only / in use) |
| `ERROR_SHARING_VIOLATION` | `0x20 (32)` | Another program has it open |

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | The address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it and does not change it. The string must be terminated with `\0` |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

On success `TRUE`, on failure `FALSE` + `GetLastError()`. If the file does not exist, `ERROR_FILE_NOT_FOUND` (2).

## Example

```c
if (!DeleteFileW(L"C:\\temp\\old.log")) {
    printf("fail: %lu\n", GetLastError());
}
```

## Malicious usage

**Attacker view** — The file-deleting API is used to erase evidence — deleting its own dropper file, deleting logs (File Deletion, T1070.004). Ransomware uses it at the stage of blocking recovery by deleting backup files and shadow-copy-related files (Inhibit System Recovery, T1490), and it is also a main step in wipers that destroy data completely (Data Destruction, T1485).

**Defender view** — What a defender should watch — Sysmon Event 23 (FileDelete, which archives the deleted file) and 26 (FileDeleteDetected), and shadow-copy-deleting commands appearing in Sysmon Event 1.

Defense — Enable Sysmon 23/26 and keep backups somewhere the attacker cannot reach (offline/immutable).
