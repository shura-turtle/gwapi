---
title: "NtCreateFile values"
api: "NtCreateFile"
slug_ref: "ntcreatefile"
---

All the values used on this page are collected here — no need to look elsewhere.

## DesiredAccess — FILE_* access rights

| Name | Hex | Meaning |
|---|---|---|
| `FILE_READ_DATA` | `0x0001` | Read data |
| `FILE_WRITE_DATA` | `0x0002` | Write data |
| `FILE_APPEND_DATA` | `0x0004` | Append data at the end |
| `FILE_READ_EA` | `0x0008` | Read EA |
| `FILE_WRITE_EA` | `0x0010` | Write EA |
| `FILE_EXECUTE` | `0x0020` | Execute |
| `FILE_DELETE_CHILD` | `0x0040` | Delete children inside |
| `FILE_READ_ATTRIBUTES` | `0x0080` | Read attributes |
| `FILE_WRITE_ATTRIBUTES` | `0x0100` | Write attributes |
| `DELETE` | `0x00010000` | Delete |
| `READ_CONTROL` | `0x00020000` | Read the security descriptor |
| `WRITE_DAC` | `0x00040000` | Modify the DACL |
| `WRITE_OWNER` | `0x00080000` | Change the owner |
| `SYNCHRONIZE` | `0x00100000` | Wait on it |
| `FILE_ALL_ACCESS` | `0x001F01FF` | All |
| `GENERIC_READ` | `0x80000000` | Generic read |
| `GENERIC_WRITE` | `0x40000000` | Generic write |
| `GENERIC_EXECUTE` | `0x20000000` | Generic execute |
| `GENERIC_ALL` | `0x10000000` | Generic all |

## ShareAccess — FILE_SHARE_*

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x0` | Do not share |
| `FILE_SHARE_READ` | `0x1` | Let others read |
| `FILE_SHARE_WRITE` | `0x2` | Let others write |
| `FILE_SHARE_DELETE` | `0x4` | Let others delete |

## CreateDisposition — FILE_* disposition

| Name | Hex | Meaning |
|---|---|---|
| `FILE_SUPERSEDE` | `0x0 (0)` | Replace if it exists, create new if not |
| `FILE_OPEN` | `0x1 (1)` | Open only if it exists |
| `FILE_CREATE` | `0x2 (2)` | Create new only (fails if it exists) |
| `FILE_OPEN_IF` | `0x3 (3)` | Open if it exists, create new if not |
| `FILE_OVERWRITE` | `0x4 (4)` | Overwrite the existing one |
| `FILE_OVERWRITE_IF` | `0x5 (5)` | Overwrite if it exists, create new if not |

## CreateOptions — FILE_* option flags

| Name | Hex | Meaning |
|---|---|---|
| `FILE_DIRECTORY_FILE` | `0x00000001` | Must be a folder |
| `FILE_WRITE_THROUGH` | `0x00000002` | Write-through |
| `FILE_SEQUENTIAL_ONLY` | `0x00000004` | Sequential only |
| `FILE_NO_INTERMEDIATE_BUFFERING` | `0x00000008` | No buffering |
| `FILE_SYNCHRONOUS_IO_ALERT` | `0x00000010` | Synchronous I/O (alertable) |
| `FILE_SYNCHRONOUS_IO_NONALERT` | `0x00000020` | Synchronous I/O |
| `FILE_NON_DIRECTORY_FILE` | `0x00000040` | Must not be a folder |
| `FILE_CREATE_TREE_CONNECTION` | `0x00000080` | Create a tree connection |
| `FILE_COMPLETE_IF_OPLOCKED` | `0x00000100` | Complete even if an oplock is present |
| `FILE_NO_EA_KNOWLEDGE` | `0x00000200` | EA not understood |
| `FILE_OPEN_REMOTE_INSTANCE` | `0x00000400` | Open a remote instance |
| `FILE_RANDOM_ACCESS` | `0x00000800` | Random-access read |
| `FILE_DELETE_ON_CLOSE` | `0x00001000` | Delete on close |
| `FILE_OPEN_BY_FILE_ID` | `0x00002000` | Open by file ID |
| `FILE_OPEN_FOR_BACKUP_INTENT` | `0x00004000` | Open for backup |
| `FILE_NO_COMPRESSION` | `0x00008000` | No compression |
| `FILE_OPEN_REQUIRING_OPLOCK` | `0x00010000` | Requires an oplock |
| `FILE_DISALLOW_EXCLUSIVE` | `0x00020000` | Not exclusive |
| `FILE_SESSION_AWARE` | `0x00040000` | Session aware |
| `FILE_RESERVE_OPFILTER` | `0x00100000` | Opfilter reserve |
| `FILE_OPEN_REPARSE_POINT` | `0x00200000` | Open the reparse point itself |
| `FILE_OPEN_NO_RECALL` | `0x00400000` | Do not recall from the cloud |
| `FILE_OPEN_FOR_FREE_SPACE_QUERY` | `0x00800000` | Open to query free space |

## IoStatusBlock.Information — result type

| Name | Hex | Meaning |
|---|---|---|
| `FILE_SUPERSEDED` | `0x0 (0)` | It was superseded |
| `FILE_OPENED` | `0x1 (1)` | It was opened |
| `FILE_CREATED` | `0x2 (2)` | It was created new |
| `FILE_OVERWRITTEN` | `0x3 (3)` | It was overwritten |
| `FILE_EXISTS` | `0x4 (4)` | Already exists |
| `FILE_DOES_NOT_EXIST` | `0x5 (5)` | Does not exist |
