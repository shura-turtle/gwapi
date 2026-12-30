---
title: "SetLastError values"
api: "SetLastError"
slug_ref: "setlasterror"
---

All the values used on this page are collected here — no need to look elsewhere.

## Commonly used error codes

| Name | Hex | Meaning |
|---|---|---|
| `ERROR_SUCCESS` | `0x0000` (0) | Success / no error |
| `ERROR_INVALID_FUNCTION` | `0x0001` (1) | Incorrect function |
| `ERROR_FILE_NOT_FOUND` | `0x0002` (2) | File not found |
| `ERROR_PATH_NOT_FOUND` | `0x0003` (3) | Path not found |
| `ERROR_TOO_MANY_OPEN_FILES` | `0x0004` (4) | Too many files open |
| `ERROR_ACCESS_DENIED` | `0x0005` (5) | Access denied — needs admin / it is protected |
| `ERROR_INVALID_HANDLE` | `0x0006` (6) | Invalid handle (it may already be closed) |
| `ERROR_NOT_ENOUGH_MEMORY` | `0x0008` (8) | Not enough memory |
| `ERROR_BAD_ENVIRONMENT` | `0x000A` (10) | The environment is incorrect |
| `ERROR_BAD_FORMAT` | `0x000B` (11) | Bad format (a corrupt exe, etc.) |
| `ERROR_INVALID_ACCESS` | `0x000C` (12) | Invalid access |
| `ERROR_INVALID_DATA` | `0x000D` (13) | The data is invalid |
| `ERROR_OUTOFMEMORY` | `0x000E` (14) | Out of memory |
| `ERROR_INVALID_DRIVE` | `0x000F` (15) | Invalid drive |
| `ERROR_NOT_SAME_DEVICE` | `0x0011` (17) | Not the same device (moving to another drive) |
| `ERROR_NO_MORE_FILES` | `0x0012` (18) | No more files (the list is finished) |
| `ERROR_WRITE_PROTECT` | `0x0013` (19) | Write-protected |
| `ERROR_NOT_READY` | `0x0015` (21) | The device is not ready yet |
| `ERROR_CRC` | `0x0017` (23) | CRC check failed (data corrupt) |
| `ERROR_SEEK` | `0x0019` (25) | Seek failed |
| `ERROR_WRITE_FAULT` | `0x001D` (29) | Write failed |
| `ERROR_READ_FAULT` | `0x001E` (30) | Read failed |
| `ERROR_GEN_FAILURE` | `0x001F` (31) | General failure (device) |
| `ERROR_SHARING_VIOLATION` | `0x0020` (32) | Another program has it open, so it cannot be opened |
| `ERROR_LOCK_VIOLATION` | `0x0021` (33) | Tried to use a locked region |
| `ERROR_SHARING_BUFFER_EXCEEDED` | `0x0024` (36) | Sharing buffer exceeded |
| `ERROR_HANDLE_EOF` | `0x0026` (38) | Reached the end of the file |
| `ERROR_HANDLE_DISK_FULL` | `0x0027` (39) | The disk is full |
| `ERROR_NOT_SUPPORTED` | `0x0032` (50) | This operation is not supported |
| `ERROR_REM_NOT_LIST` | `0x0033` (51) | The remote computer is not available |
| `ERROR_BAD_NETPATH` | `0x0035` (53) | Network path not found |
| `ERROR_NETWORK_BUSY` | `0x0036` (54) | The network is busy |
| `ERROR_DEV_NOT_EXIST` | `0x0037` (55) | The network resource no longer exists |
| `ERROR_UNEXP_NET_ERR` | `0x003B` (59) | Unexpected network error |
| `ERROR_NETNAME_DELETED` | `0x0040` (64) | The network name is gone |
| `ERROR_NETWORK_ACCESS_DENIED` | `0x0041` (65) | Network access denied |
| `ERROR_BAD_NET_NAME` | `0x0043` (67) | Network name not found |
| `ERROR_FILE_EXISTS` | `0x0050` (80) | The file already exists |
| `ERROR_CANNOT_MAKE` | `0x0052` (82) | Cannot create the directory/file |
| `ERROR_FAIL_I24` | `0x0053` (83) | Critical error handling failed |
| `ERROR_OUT_OF_STRUCTURES` | `0x0054` (84) | Out of structures |
| `ERROR_ALREADY_ASSIGNED` | `0x0055` (85) | The drive letter is already in use |
| `ERROR_INVALID_PASSWORD` | `0x0056` (86) | The password is incorrect |
| `ERROR_INVALID_PARAMETER` | `0x0057` (87) | Invalid parameter — the most common one |
| `ERROR_NET_WRITE_FAULT` | `0x0058` (88) | Network write failed |
| `ERROR_BROKEN_PIPE` | `0x006D` (109) | The pipe is broken (the other end closed it) |
| `ERROR_OPEN_FAILED` | `0x006E` (110) | Open failed |
| `ERROR_BUFFER_OVERFLOW` | `0x006F` (111) | Buffer too small / name too long |
| `ERROR_DISK_FULL` | `0x0070` (112) | The disk is full |
| `ERROR_INVALID_TARGET_HANDLE` | `0x0072` (114) | Invalid target handle |
| `ERROR_CALL_NOT_IMPLEMENTED` | `0x0078` (120) | This API is not present on this system |
| `ERROR_SEM_TIMEOUT` | `0x0079` (121) | Semaphore timeout |
| `ERROR_INSUFFICIENT_BUFFER` | `0x007A` (122) | Buffer too small — it often returns the required size |
| `ERROR_INVALID_NAME` | `0x007B` (123) | Invalid name (contains characters that are not allowed) |
| `ERROR_INVALID_LEVEL` | `0x007C` (124) | Invalid level |
| `ERROR_MOD_NOT_FOUND` | `0x007E` (126) | DLL/module not found |
| `ERROR_PROC_NOT_FOUND` | `0x007F` (127) | Function (export) not found |
| `ERROR_WAIT_NO_CHILDREN` | `0x0080` (128) | No child process to wait for |
| `ERROR_CHILD_NOT_COMPLETE` | `0x0081` (129) | The child is not finished yet |
| `ERROR_NEGATIVE_SEEK` | `0x0083` (131) | Tried to seek before the start of the file |
