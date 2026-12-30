---
title: "GetFileInformationByHandle values"
api: "GetFileInformationByHandle"
slug_ref: "getfileinformationbyhandle"
---

All the values used on this page are collected here — no need to look elsewhere.

## BY_HANDLE_FILE_INFORMATION fields

| Field | Meaning |
|---|---|
| `dwFileAttributes` | FILE_ATTRIBUTE_* flags |
| `ftCreationTime` | Creation time (UTC FILETIME) |
| `ftLastAccessTime` | Last read/write time |
| `ftLastWriteTime` | Last modification time |
| `dwVolumeSerialNumber` | Disk volume number |
| `nFileSizeHigh / nFileSizeLow` | File size in two 64-bit parts |
| `nNumberOfLinks` | Number of hard links |
| `nFileIndexHigh / nFileIndexLow` | File ID in two 64-bit parts |

## Commonly used FILE_ATTRIBUTE_* values

| Value name | Hex value | Meaning |
|---|---|---|
| `FILE_ATTRIBUTE_READONLY` | `0x00000001` | Read only |
| `FILE_ATTRIBUTE_HIDDEN` | `0x00000002` | Hidden |
| `FILE_ATTRIBUTE_SYSTEM` | `0x00000004` | System file |
| `FILE_ATTRIBUTE_DIRECTORY` | `0x00000010` | Folder |
| `FILE_ATTRIBUTE_ARCHIVE` | `0x00000020` | Archive bit |
| `FILE_ATTRIBUTE_NORMAL` | `0x00000080` | Normal file |
| `FILE_ATTRIBUTE_TEMPORARY` | `0x00000100` | Temporary file |
| `FILE_ATTRIBUTE_REPARSE_POINT` | `0x00000400` | Symlink / junction |
