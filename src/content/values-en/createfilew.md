---
title: "CreateFileW values"
api: "CreateFileW"
slug_ref: "createfilew"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwDesiredAccess — what access you are requesting

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x00000000` | Request no access — opened only to check whether the file exists or to query its attributes |
| `GENERIC_READ` | `0x80000000` | Read access (most common) |
| `GENERIC_WRITE` | `0x40000000` | Write access |
| `GENERIC_EXECUTE` | `0x20000000` | Run/execute access |
| `GENERIC_ALL` | `0x10000000` | All access |
| `DELETE` | `0x00010000` | Delete access (often combined with FILE_FLAG_DELETE_ON_CLOSE) |
| `READ_CONTROL` | `0x00020000` | Permission to read the security descriptor |
| `WRITE_DAC` | `0x00040000` | Permission to change the access list (DACL) |
| `WRITE_OWNER` | `0x00080000` | Permission to change the owner |
| `SYNCHRONIZE` | `0x00100000` | Permission to wait until I/O completes |
| `FILE_READ_DATA / FILE_LIST_DIRECTORY` | `0x0001` | Permission to read file data / for a folder, to list its contents |
| `FILE_WRITE_DATA / FILE_ADD_FILE` | `0x0002` | Permission to write file data / to add files to a folder |
| `FILE_APPEND_DATA / FILE_ADD_SUBDIRECTORY` | `0x0004` | Permission to append at the end of a file / to create subfolders in a folder |
| `FILE_READ_EA` | `0x0008` | Permission to read extended attributes |
| `FILE_WRITE_EA` | `0x0010` | Permission to write extended attributes |
| `FILE_EXECUTE / FILE_TRAVERSE` | `0x0020` | Run permission / permission to traverse a folder |
| `FILE_DELETE_CHILD` | `0x0040` | Permission to delete files/subfolders inside a folder |
| `FILE_READ_ATTRIBUTES` | `0x0080` | Permission to read attributes (size, dates, etc.) |
| `FILE_WRITE_ATTRIBUTES` | `0x0100` | Permission to write attributes |
| `FILE_ALL_ACCESS` | `0x001F01FF` | All file access |
| `FILE_GENERIC_READ` | `0x00120089` | GENERIC_READ mapped for files |
| `FILE_GENERIC_WRITE` | `0x00120116` | GENERIC_WRITE mapped for files |
| `FILE_GENERIC_EXECUTE` | `0x001200A0` | GENERIC_EXECUTE mapped for files |

For example, read+write is `GENERIC_READ | GENERIC_WRITE` = `0xC0000000`.

## dwShareMode — what you allow others while you have it open

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x00000000` | Others may not open it at all (you alone) |
| `FILE_SHARE_READ` | `0x00000001` | Let others open it for reading |
| `FILE_SHARE_WRITE` | `0x00000002` | Let others open it for writing |
| `FILE_SHARE_DELETE` | `0x00000004` | Let others delete / rename it |

Usually `FILE_SHARE_READ | FILE_SHARE_WRITE` = `0x3` is given. Without sharing, another program opening it fails with `ERROR_SHARING_VIOLATION` (32).

## dwCreationDisposition — what to do if the file exists / does not exist

| Name | Hex | Meaning |
|---|---|---|
| `CREATE_NEW` | `0x00000001` | Create a new file only. Fails if it already exists (`ERROR_FILE_EXISTS` 80) |
| `CREATE_ALWAYS` | `0x00000002` | Always create new. If it already exists, the old one is deleted and started over (overwrite) |
| `OPEN_EXISTING` | `0x00000003` | Open only if it exists. Fails if it does not (`ERROR_FILE_NOT_FOUND` 2). This is the only option for opening devices |
| `OPEN_ALWAYS` | `0x00000004` | Open if it exists, create new if it does not |
| `TRUNCATE_EXISTING` | `0x00000005` | Truncate an existing file to size 0 and open it. Requires GENERIC_WRITE |

## dwFlagsAndAttributes (part 1) — FILE_ATTRIBUTE_*

| Name | Hex | Meaning |
|---|---|---|
| `FILE_ATTRIBUTE_READONLY` | `0x00000001` | Read-only, cannot be modified |
| `FILE_ATTRIBUTE_HIDDEN` | `0x00000002` | Hidden (not normally visible in Explorer) |
| `FILE_ATTRIBUTE_SYSTEM` | `0x00000004` | System file |
| `FILE_ATTRIBUTE_DIRECTORY` | `0x00000010` | It is a folder (cannot be set, only returned) |
| `FILE_ATTRIBUTE_ARCHIVE` | `0x00000020` | Marked for backup |
| `FILE_ATTRIBUTE_DEVICE` | `0x00000040` | It is a device (reserved) |
| `FILE_ATTRIBUTE_NORMAL` | `0x00000080` | Nothing special. Ignored when combined with other attributes |
| `FILE_ATTRIBUTE_TEMPORARY` | `0x00000100` | Temporary file — usually kept only in cache |
| `FILE_ATTRIBUTE_SPARSE_FILE` | `0x00000200` | Sparse file (large empty ranges are not stored on disk) |
| `FILE_ATTRIBUTE_REPARSE_POINT` | `0x00000400` | It is a link / junction |
| `FILE_ATTRIBUTE_COMPRESSED` | `0x00000800` | Compressed with NTFS compression |
| `FILE_ATTRIBUTE_OFFLINE` | `0x00001000` | Data is in offline storage (reading it will be slow) |
| `FILE_ATTRIBUTE_NOT_CONTENT_INDEXED` | `0x00002000` | Windows Search should not index it |
| `FILE_ATTRIBUTE_ENCRYPTED` | `0x00004000` | Encrypted with EFS |
| `FILE_ATTRIBUTE_INTEGRITY_STREAM` | `0x00008000` | Has a ReFS integrity stream |
| `FILE_ATTRIBUTE_VIRTUAL` | `0x00010000` | Virtual file (system use) |
| `FILE_ATTRIBUTE_NO_SCRUB_DATA` | `0x00020000` | No ReFS data scrubbing |
| `FILE_ATTRIBUTE_EA / FILE_ATTRIBUTE_RECALL_ON_OPEN` | `0x00040000` | Has extended attributes / fetched back from the cloud only when opened (OneDrive) |
| `FILE_ATTRIBUTE_PINNED` | `0x00080000` | Always keep the cloud file on this machine (pin) |
| `FILE_ATTRIBUTE_UNPINNED` | `0x00100000` | Do not keep the cloud file on this machine |
| `FILE_ATTRIBUTE_RECALL_ON_DATA_ACCESS` | `0x00400000` | Fetched back from the cloud only when its data is read |

## dwFlagsAndAttributes (part 2) — FILE_FLAG_*

| Name | Hex | Meaning |
|---|---|---|
| `FILE_FLAG_WRITE_THROUGH` | `0x80000000` | Every write goes straight through to disk (do not wait in cache) |
| `FILE_FLAG_OVERLAPPED` | `0x40000000` | Async I/O — you can keep working while reading/writing instead of waiting |
| `FILE_FLAG_NO_BUFFERING` | `0x20000000` | Straight to disk without the cache. The buffer must be aligned to the sector size |
| `FILE_FLAG_RANDOM_ACCESS` | `0x10000000` | Random places will be read (tune the cache for that) |
| `FILE_FLAG_SEQUENTIAL_SCAN` | `0x08000000` | Read sequentially (the cache reads ahead) |
| `FILE_FLAG_DELETE_ON_CLOSE` | `0x04000000` | Delete the file as soon as the handle is closed. Requires DELETE access |
| `FILE_FLAG_BACKUP_SEMANTICS` | `0x02000000` | Needed to open a folder / for backup |
| `FILE_FLAG_POSIX_SEMANTICS` | `0x01000000` | Distinguish upper/lower case in names (POSIX style) |
| `FILE_FLAG_SESSION_AWARE` | `0x00800000` | Session-specific device (e.g. \\.\GLOBALROOT) |
| `FILE_FLAG_OPEN_REPARSE_POINT` | `0x00200000` | If it is a link, open the link itself (not its target) |
| `FILE_FLAG_OPEN_NO_RECALL` | `0x00100000` | Open a cloud file without fetching it back |
| `FILE_FLAG_FIRST_PIPE_INSTANCE` | `0x00080000` | Must be the first instance of the named pipe |
| `SECURITY_SQOS_PRESENT` | `0x00100000` | An impersonation level is specified (combined with one of the 4 below) |
| `SECURITY_ANONYMOUS` | `0x00000000` | The server must not know who you are |
| `SECURITY_IDENTIFICATION` | `0x00010000` | The server may know who you are, but may not act as you |
| `SECURITY_IMPERSONATION` | `0x00020000` | The server may impersonate you and act as you (the usual case) |
| `SECURITY_DELEGATION` | `0x00030000` | The server may act as you all the way to other machines |
| `SECURITY_EFFECTIVE_ONLY` | `0x00080000` | Give the server only the privileges that are enabled |

On failure the return value is `INVALID_HANDLE_VALUE` = `(HANDLE)-1` = `0xFFFFFFFFFFFFFFFF` (64-bit) — it is not `NULL`, be careful.
