---
title: "NtQueryDirectoryFile values"
api: "NtQueryDirectoryFile"
slug_ref: "ntquerydirectoryfile"
---

All the values used on this page are collected here — no need to look elsewhere.

## FileInformationClass — classes usable for a directory

| Name | Hex | Meaning |
|---|---|---|
| `FileDirectoryInformation` | `1` | Basic — name, size, times, attributes |
| `FileFullDirectoryInformation` | `2` | Basic + EA size |
| `FileBothDirectoryInformation` | `3` | Basic + short name (8.3) — the most used |
| `FileNamesInformation` | `12` | Names only — the lightest and fastest |
| `FileIdBothDirectoryInformation` | `37` | Both + file ID |
| `FileIdFullDirectoryInformation` | `38` | Full + file ID |
| `FileIdExtdDirectoryInformation` | `60` | With the full ID (128-bit) |
| `FileIdExtdBothDirectoryInformation` | `63` | Full ID + short name |

## Important fields inside the entry struct

| Name | Hex | Meaning |
|---|---|---|
| `NextEntryOffset` | `ULONG (start of struct)` | Byte offset to the next entry; 0 means the last one |
| `FileNameLength` | `ULONG` | Name length in bytes (no null) |
| `EndOfFile / AllocationSize` | `LARGE_INTEGER` | File size / disk allocation |
| `FileAttributes` | `ULONG` | FILE_ATTRIBUTE_* flags |
| `FileName[1]` | `WCHAR[]` | Name (not null-terminated — read it using FileNameLength) |
