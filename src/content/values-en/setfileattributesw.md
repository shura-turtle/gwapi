---
title: "SetFileAttributesW values"
api: "SetFileAttributesW"
slug_ref: "setfileattributesw"
---

## FILE_ATTRIBUTE_* — all file attributes

| Name | Hex | Meaning |
|---|---|---|
| `FILE_ATTRIBUTE_READONLY` | `0x00000001` | Read-only, cannot be changed |
| `FILE_ATTRIBUTE_HIDDEN` | `0x00000002` | Hidden (not normally visible in Explorer) |
| `FILE_ATTRIBUTE_SYSTEM` | `0x00000004` | System file |
| `FILE_ATTRIBUTE_DIRECTORY` | `0x00000010` | It is a folder (cannot be set, only appears in results) |
| `FILE_ATTRIBUTE_ARCHIVE` | `0x00000020` | Marked for backup |
| `FILE_ATTRIBUTE_DEVICE` | `0x00000040` | It is a device (reserved) |
| `FILE_ATTRIBUTE_NORMAL` | `0x00000080` | Nothing special. Ignored if combined with other attributes |
| `FILE_ATTRIBUTE_TEMPORARY` | `0x00000100` | Temporary file — tends to be kept only in cache |
| `FILE_ATTRIBUTE_SPARSE_FILE` | `0x00000200` | Sparse file (large empty areas are not stored on disk) |
| `FILE_ATTRIBUTE_REPARSE_POINT` | `0x00000400` | It is a link / junction |
| `FILE_ATTRIBUTE_COMPRESSED` | `0x00000800` | Compressed with NTFS compression |
| `FILE_ATTRIBUTE_OFFLINE` | `0x00001000` | The data is in offline storage (reading it takes a while) |
| `FILE_ATTRIBUTE_NOT_CONTENT_INDEXED` | `0x00002000` | Windows Search must not index it |
| `FILE_ATTRIBUTE_ENCRYPTED` | `0x00004000` | Encrypted with EFS |
| `FILE_ATTRIBUTE_INTEGRITY_STREAM` | `0x00008000` | Has a ReFS integrity stream |
| `FILE_ATTRIBUTE_VIRTUAL` | `0x00010000` | Virtual file (system use) |
| `FILE_ATTRIBUTE_NO_SCRUB_DATA` | `0x00020000` | No ReFS data scrubbing |
| `FILE_ATTRIBUTE_EA / FILE_ATTRIBUTE_RECALL_ON_OPEN` | `0x00040000` | Has extended attributes / downloaded back from the cloud only when opened (OneDrive) |
| `FILE_ATTRIBUTE_PINNED` | `0x00080000` | Always keep the cloud file on this machine (pin) |
| `FILE_ATTRIBUTE_UNPINNED` | `0x00100000` | Do not keep the cloud file on this machine |
| `FILE_ATTRIBUTE_RECALL_ON_DATA_ACCESS` | `0x00400000` | Downloaded back from the cloud only when the data is read |

Attributes can be combined with `|`. To check one, test the bit like `if (attr & FILE_ATTRIBUTE_DIRECTORY)`. On failure `GetFileAttributesW` returns `INVALID_FILE_ATTRIBUTES` = `0xFFFFFFFF`.
