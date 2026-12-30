---
title: "SetFileInformationByHandle values"
api: "SetFileInformationByHandle"
slug_ref: "setfileinformationbyhandle"
---

All the values used on this page are collected here — no need to look elsewhere.

## FILE_INFO_BY_HANDLE_CLASS values

This is the enum used in `GetFileInformationByHandleEx` / `SetFileInformationByHandle`. It is not the same as the NT native `FILE_INFORMATION_CLASS` (used in NtQueryInformationFile, where FileBasicInformation=4 and so on) — do not mix up the numbers.

| Value name | Hex value | Struct / meaning |
|---|---|---|
| `FileBasicInfo` | `0x00 (0)` | FILE_BASIC_INFO — 4 timestamps + attributes (get/set) |
| `FileStandardInfo` | `0x01 (1)` | FILE_STANDARD_INFO — size, link count (get only) |
| `FileNameInfo` | `0x02 (2)` | FILE_NAME_INFO — file name (get only) |
| `FileRenameInfo` | `0x03 (3)` | FILE_RENAME_INFO — rename (set only) |
| `FileDispositionInfo` | `0x04 (4)` | FILE_DISPOSITION_INFO — delete on close (set only) |
| `FileAllocationInfo` | `0x05 (5)` | FILE_ALLOCATION_INFO — reserve disk space in advance (set only) |
| `FileEndOfFileInfo` | `0x06 (6)` | FILE_END_OF_FILE_INFO — set the end of the file (set only) |
| `FileStreamInfo` | `0x07 (7)` | FILE_STREAM_INFO — list of alternate data streams (get only) |
| `FileCompressionInfo` | `0x08 (8)` | FILE_COMPRESSION_INFO (get only) |
| `FileAttributeTagInfo` | `0x09 (9)` | FILE_ATTRIBUTE_TAG_INFO (get only) |
| `FileIdBothDirectoryInfo` | `0x0A (10)` | List of files in a folder + ID (get only) |
| `FileIdBothDirectoryRestartInfo` | `0x0B (11)` | The above, restarted from the beginning (get only) |
| `FileIoPriorityHintInfo` | `0x0C (12)` | FILE_IO_PRIORITY_HINT_INFO — I/O priority (set only) |
| `FileRemoteProtocolInfo` | `0x0D (13)` | Remote protocol information (get only) |
| `FileFullDirectoryInfo` | `0x0E (14)` | Full folder listing (get only) |
| `FileFullDirectoryRestartInfo` | `0x0F (15)` | The above, restarted from the beginning (get only) |
| `FileStorageInfo` | `0x10 (16)` | FILE_STORAGE_INFO (get only) |
| `FileAlignmentInfo` | `0x11 (17)` | FILE_ALIGNMENT_INFO (get only) |
| `FileIdInfo` | `0x12 (18)` | FILE_ID_INFO — volume serial + file ID (get only) |
| `FileIdExtdDirectoryInfo` | `0x13 (19)` | Folder listing + extended ID (get only) |
| `FileIdExtdDirectoryRestartInfo` | `0x14 (20)` | The above, restarted from the beginning (get only) |
| `FileDispositionInfoEx` | `0x15 (21)` | FILE_DISPOSITION_INFO_EX (set only) |
| `FileRenameInfoEx` | `0x16 (22)` | FILE_RENAME_INFO_EX (set only) |
| `FileCaseSensitiveInfo` | `0x17 (23)` | FILE_CASE_SENSITIVE_INFO (get/set) |
| `FileNormalizedNameInfo` | `0x18 (24)` | FILE_NAME_INFO, normalized name (get only) |
| `MaximumFileInfoByHandleClass` | `0x19 (25)` | Upper limit — do not use as a value |

## Access needed

| Value name | Hex value | What it is for |
|---|---|---|
| `DELETE` | `0x00010000` | Delete / rename |
| `FILE_WRITE_ATTRIBUTES` | `0x00000100` | Change timestamps / attributes |
| `GENERIC_WRITE` | `0x40000000` | Change size / allocation |
| `ERROR_ACCESS_DENIED` | `0x5 (5)` | Not enough access |
