---
title: "GetLastError values"
api: "GetLastError"
slug_ref: "getlasterror"
---

All the values used on this page are collected here — no need to look elsewhere.

## Commonly used error codes

| Name | Hex | Meaning |
|---|---|---|
| `ERROR_SUCCESS` | `0x0000` (0) | Success / no error |
| `ERROR_INVALID_FUNCTION` | `0x0001` (1) | Invalid function |
| `ERROR_FILE_NOT_FOUND` | `0x0002` (2) | File not found |
| `ERROR_PATH_NOT_FOUND` | `0x0003` (3) | Path not found |
| `ERROR_TOO_MANY_OPEN_FILES` | `0x0004` (4) | Too many open files |
| `ERROR_ACCESS_DENIED` | `0x0005` (5) | Access denied — needs admin / is protected |
| `ERROR_INVALID_HANDLE` | `0x0006` (6) | Invalid handle (may already be closed) |
| `ERROR_NOT_ENOUGH_MEMORY` | `0x0008` (8) | Not enough memory |
| `ERROR_BAD_ENVIRONMENT` | `0x000A` (10) | Invalid environment |
| `ERROR_BAD_FORMAT` | `0x000B` (11) | Invalid format (corrupt exe, etc.) |
| `ERROR_INVALID_ACCESS` | `0x000C` (12) | Invalid access |
| `ERROR_INVALID_DATA` | `0x000D` (13) | Invalid data |
| `ERROR_OUTOFMEMORY` | `0x000E` (14) | Out of memory |
| `ERROR_INVALID_DRIVE` | `0x000F` (15) | Invalid drive |
| `ERROR_NOT_SAME_DEVICE` | `0x0011` (17) | Not the same device (moving to another drive) |
| `ERROR_NO_MORE_FILES` | `0x0012` (18) | No more files (end of list) |
| `ERROR_WRITE_PROTECT` | `0x0013` (19) | Write-protected |
| `ERROR_NOT_READY` | `0x0015` (21) | Device not ready yet |
| `ERROR_CRC` | `0x0017` (23) | CRC check failed (corrupt data) |
| `ERROR_SEEK` | `0x0019` (25) | Seek failed |
| `ERROR_WRITE_FAULT` | `0x001D` (29) | Write failed |
| `ERROR_READ_FAULT` | `0x001E` (30) | Read failed |
| `ERROR_GEN_FAILURE` | `0x001F` (31) | General failure (device) |
| `ERROR_SHARING_VIOLATION` | `0x0020` (32) | Cannot open because another program has it open |
| `ERROR_LOCK_VIOLATION` | `0x0021` (33) | Tried to use a locked region |
| `ERROR_SHARING_BUFFER_EXCEEDED` | `0x0024` (36) | Sharing buffer exceeded |
| `ERROR_HANDLE_EOF` | `0x0026` (38) | Reached the end of the file |
| `ERROR_HANDLE_DISK_FULL` | `0x0027` (39) | Disk full |
| `ERROR_NOT_SUPPORTED` | `0x0032` (50) | This operation is not supported |
| `ERROR_REM_NOT_LIST` | `0x0033` (51) | Remote computer not available |
| `ERROR_BAD_NETPATH` | `0x0035` (53) | Network path not found |
| `ERROR_NETWORK_BUSY` | `0x0036` (54) | Network busy |
| `ERROR_DEV_NOT_EXIST` | `0x0037` (55) | Network resource no longer exists |
| `ERROR_UNEXP_NET_ERR` | `0x003B` (59) | Unexpected network error |
| `ERROR_NETNAME_DELETED` | `0x0040` (64) | Network name disappeared |
| `ERROR_NETWORK_ACCESS_DENIED` | `0x0041` (65) | Network access denied |
| `ERROR_BAD_NET_NAME` | `0x0043` (67) | Network name not found |
| `ERROR_FILE_EXISTS` | `0x0050` (80) | File already exists |
| `ERROR_CANNOT_MAKE` | `0x0052` (82) | Cannot create directory/file |
| `ERROR_FAIL_I24` | `0x0053` (83) | Critical error handling failed |
| `ERROR_OUT_OF_STRUCTURES` | `0x0054` (84) | Out of structures |
| `ERROR_ALREADY_ASSIGNED` | `0x0055` (85) | Drive letter already in use |
| `ERROR_INVALID_PASSWORD` | `0x0056` (86) | Invalid password |
| `ERROR_INVALID_PARAMETER` | `0x0057` (87) | Invalid parameter — the most common one |
| `ERROR_NET_WRITE_FAULT` | `0x0058` (88) | Network write failed |
| `ERROR_BROKEN_PIPE` | `0x006D` (109) | Pipe broken (the other end closed it) |
| `ERROR_OPEN_FAILED` | `0x006E` (110) | Open failed |
| `ERROR_BUFFER_OVERFLOW` | `0x006F` (111) | Buffer too small / name too long |
| `ERROR_DISK_FULL` | `0x0070` (112) | Disk full |
| `ERROR_INVALID_TARGET_HANDLE` | `0x0072` (114) | Invalid target handle |
| `ERROR_CALL_NOT_IMPLEMENTED` | `0x0078` (120) | This API is not present on this system |
| `ERROR_SEM_TIMEOUT` | `0x0079` (121) | Semaphore timeout |
| `ERROR_INSUFFICIENT_BUFFER` | `0x007A` (122) | Buffer too small — often returns the required size |
| `ERROR_INVALID_NAME` | `0x007B` (123) | Invalid name (contains disallowed characters) |
| `ERROR_INVALID_LEVEL` | `0x007C` (124) | Invalid level |
| `ERROR_MOD_NOT_FOUND` | `0x007E` (126) | DLL/module not found |
| `ERROR_PROC_NOT_FOUND` | `0x007F` (127) | Function (export) not found |
| `ERROR_WAIT_NO_CHILDREN` | `0x0080` (128) | No child process to wait for |
| `ERROR_CHILD_NOT_COMPLETE` | `0x0081` (129) | Child not finished yet |
| `ERROR_NEGATIVE_SEEK` | `0x0083` (131) | Tried to seek before the start of the file |
| `ERROR_SEEK_ON_DEVICE` | `0x0084` (132) | Cannot seek on a device |
| `ERROR_DIR_NOT_EMPTY` | `0x0091` (145) | Folder not empty (files inside) |
| `ERROR_BAD_PATHNAME` | `0x00A1` (161) | Invalid path |
| `ERROR_SIGNAL_PENDING` | `0x00A2` (162) | Signal pending |
| `ERROR_MAX_THRDS_REACHED` | `0x00A4` (164) | Maximum number of threads reached |
| `ERROR_LOCK_FAILED` | `0x00A7` (167) | Locking failed |
| `ERROR_BUSY` | `0x00AA` (170) | Busy |
| `ERROR_CANCEL_VIOLATION` | `0x00AD` (173) | Canceling a lock failed |
| `ERROR_INVALID_SEGMENT_NUMBER` | `0x00B4` (180) | Invalid segment number |
| `ERROR_INVALID_ORDINAL` | `0x00B6` (182) | Invalid ordinal |
| `ERROR_ALREADY_EXISTS` | `0x00B7` (183) | Already exists (key/file/object) |
| `ERROR_INVALID_FLAG_NUMBER` | `0x00BA` (186) | Invalid flag |
| `ERROR_SEM_NOT_FOUND` | `0x00BB` (187) | Semaphore not found |
| `ERROR_INVALID_MODULETYPE` | `0x00BE` (190) | Invalid module type |
| `ERROR_INVALID_EXE_SIGNATURE` | `0x00BF` (191) | Invalid exe signature |
| `ERROR_BAD_EXE_FORMAT` | `0x00C1` (193) | Invalid exe format (wrong 32/64-bit, etc.) |
| `ERROR_ENVIRONMENT_NOT_FOUND` | `0x00CB` (203) | Environment variable not found |
| `ERROR_FILENAME_EXCED_RANGE` | `0x00CE` (206) | File name too long |
| `ERROR_LOCKED` | `0x00D4` (212) | Locked |
| `ERROR_TOO_MANY_MODULES` | `0x00D6` (214) | Too many DLLs loaded |
| `ERROR_EXE_MACHINE_TYPE_MISMATCH` | `0x00D8` (216) | Exe is for a different CPU type |
| `ERROR_EXE_CANNOT_MODIFY_SIGNED_BINARY` | `0x00D9` (217) | Cannot modify a signed exe |
| `ERROR_EXE_CANNOT_MODIFY_STRONG_SIGNED_BINARY` | `0x00DA` (218) | Cannot modify a strong-signed exe |
| `ERROR_FILE_TOO_LARGE` | `0x00DF` (223) | File too large |
| `ERROR_VIRUS_INFECTED` | `0x00E1` (225) | Blocked because a virus was found |
| `ERROR_VIRUS_DELETED` | `0x00E2` (226) | File containing a virus was deleted |
| `ERROR_BAD_PIPE` | `0x00E6` (230) | Pipe in an invalid state |
| `ERROR_PIPE_BUSY` | `0x00E7` (231) | Pipe busy |
| `ERROR_NO_DATA` | `0x00E8` (232) | Pipe closed / no data |
| `ERROR_PIPE_NOT_CONNECTED` | `0x00E9` (233) | Other end of the pipe not connected |
| `ERROR_MORE_DATA` | `0x00EA` (234) | More data available — call again with a bigger buffer |
| `ERROR_INVALID_EA_NAME` | `0x00FE` (254) | Invalid extended attribute name |
| `ERROR_WAIT_TIMEOUT` | `0x0102` (258) | Wait timed out |
| `ERROR_NO_MORE_ITEMS` | `0x0103` (259) | No more items (end of list) |
| `ERROR_CANNOT_COPY` | `0x0106` (262) | Cannot copy |
| `ERROR_DIRECTORY` | `0x0107` (263) | Invalid directory name |
| `ERROR_DIRECTORY_NOT_SUPPORTED` | `0x010B` (267) | Directory not supported here |
| `ERROR_EAS_NOT_SUPPORTED` | `0x011A` (282) | Extended attributes not supported |
| `ERROR_NOT_OWNER` | `0x0120` (288) | Not the owner |
| `ERROR_TOO_MANY_POSTS` | `0x012A` (298) | Too many semaphore posts |
| `ERROR_PARTIAL_COPY` | `0x012B` (299) | Only part of the memory was copied (ReadProcessMemory) |
| `ERROR_MR_MID_NOT_FOUND` | `0x013D` (317) | Message text not found |
| `ERROR_SCOPE_NOT_FOUND` | `0x013E` (318) | Scope not found |
| `ERROR_INVALID_ADDRESS` | `0x01E7` (487) | Invalid address (VirtualAlloc, etc.) |
| `ERROR_ARITHMETIC_OVERFLOW` | `0x0216` (534) | Arithmetic overflow |
| `ERROR_PIPE_CONNECTED` | `0x0217` (535) | Other end of the pipe already connected |
| `ERROR_PIPE_LISTENING` | `0x0218` (536) | Pipe is listening |
| `ERROR_VERIFIER_STOP` | `0x0219` (537) | Application Verifier stopped it |
| `ERROR_ABIOS_ERROR` | `0x021A` (538) | ABIOS error |
| `ERROR_WX86_WARNING` | `0x021B` (539) | WX86 warning |
| `ERROR_WX86_ERROR` | `0x021C` (540) | WX86 error |
| `ERROR_TIMER_NOT_CANCELED` | `0x021D` (541) | Timer not canceled yet |
| `ERROR_UNWIND` | `0x021E` (542) | Unwind exception |
| `ERROR_BAD_STACK` | `0x021F` (543) | Invalid stack |
| `ERROR_INVALID_UNWIND_TARGET` | `0x0220` (544) | Invalid unwind target |
| `ERROR_INVALID_PORT_ATTRIBUTES` | `0x0221` (545) | Invalid port attributes |
| `ERROR_PORT_MESSAGE_TOO_LONG` | `0x0222` (546) | Port message too long |
| `ERROR_INVALID_QUOTA_LOWER` | `0x0223` (547) | Invalid quota reduction |
| `ERROR_DEVICE_ALREADY_ATTACHED` | `0x0224` (548) | Device already attached |
| `ERROR_INSTRUCTION_MISALIGNMENT` | `0x0225` (549) | Instruction misaligned |
| `ERROR_PROFILING_NOT_STARTED` | `0x0226` (550) | Profiling not started yet |
| `ERROR_PROFILING_NOT_STOPPED` | `0x0227` (551) | Profiling not stopped yet |
| `ERROR_COULD_NOT_INTERPRET` | `0x0228` (552) | Could not interpret the ACL |
| `ERROR_PROFILING_AT_LIMIT` | `0x0229` (553) | Maximum number of profiling objects reached |
| `ERROR_CANT_WAIT` | `0x022A` (554) | Cannot wait |
| `ERROR_CANT_TERMINATE_SELF` | `0x022B` (555) | Cannot terminate itself |
| `ERROR_UNEXPECTED_MM_CREATE_ERR` | `0x022C` (556) | Memory manager error |
| `ERROR_UNEXPECTED_MM_MAP_ERROR` | `0x022D` (557) | Memory map error |
| `ERROR_UNEXPECTED_MM_EXTEND_ERR` | `0x022E` (558) | Memory extend error |
| `ERROR_BAD_FUNCTION_TABLE` | `0x022F` (559) | Invalid function table |
| `ERROR_NO_GUID_TRANSLATION` | `0x0230` (560) | Cannot translate GUID |
| `ERROR_INVALID_LDT_SIZE` | `0x0231` (561) | Invalid LDT size |
| `ERROR_NOACCESS` | `0x03E6` (998) | Cannot access memory (about an access violation) |
| `ERROR_NO_TOKEN` | `0x03F0` (1008) | No token |
| `ERROR_SERVICE_REQUEST_TIMEOUT` | `0x041D` (1053) | Service did not respond in time |
| `ERROR_SERVICE_ALREADY_RUNNING` | `0x0420` (1056) | Service already running |
| `ERROR_SERVICE_DISABLED` | `0x0422` (1058) | Service disabled |
| `ERROR_SERVICE_DOES_NOT_EXIST` | `0x0424` (1060) | Service does not exist |
| `ERROR_SERVICE_NOT_ACTIVE` | `0x0426` (1062) | Service not started yet |
| `ERROR_SERVICE_SPECIFIC_ERROR` | `0x042A` (1066) | Service-specific error |
| `ERROR_SERVICE_MARKED_FOR_DELETE` | `0x0430` (1072) | Service marked for deletion |
| `ERROR_SERVICE_EXISTS` | `0x0431` (1073) | Service already exists |
| `ERROR_SERVICE_DEPENDENCY_DELETED` | `0x0433` (1075) | A service it depends on was deleted |
| `ERROR_SERVICE_NEVER_STARTED` | `0x0435` (1077) | Service has never been started |
| `ERROR_DLL_INIT_FAILED` | `0x045A` (1114) | DLL initialization failed (DllMain returned FALSE) |
| `ERROR_DLL_NOT_FOUND` | `0x0485` (1157) | A DLL it depends on was not found |
| `ERROR_CANCELLED` | `0x04C7` (1223) | User canceled it |
| `ERROR_NETWORK_UNREACHABLE` | `0x04CF` (1231) | Network unreachable |
| `ERROR_NOT_ALL_ASSIGNED` | `0x0514` (1300) | Not all privileges assigned (AdjustTokenPrivileges) |
| `ERROR_PRIVILEGE_NOT_HELD` | `0x0522` (1314) | Required privilege not held |
| `ERROR_LOGON_FAILURE` | `0x052E` (1326) | Logon failed (wrong name/password) |
| `ERROR_ACCOUNT_DISABLED` | `0x0533` (1331) | Account disabled |
| `ERROR_NONE_MAPPED` | `0x0534` (1332) | Cannot map name to SID |
| `ERROR_BAD_IMPERSONATION_LEVEL` | `0x0542` (1346) | Invalid impersonation level |
| `ERROR_CANT_OPEN_ANONYMOUS` | `0x0543` (1347) | Cannot open an anonymous token |
| `ERROR_NO_SUCH_DOMAIN` | `0x054B` (1355) | Domain does not exist |
| `ERROR_LOGON_TYPE_NOT_GRANTED` | `0x0569` (1385) | This logon type is not granted |
| `ERROR_NO_SYSTEM_RESOURCES` | `0x05AA` (1450) | Out of system resources |
| `ERROR_PAGEFILE_QUOTA` | `0x05AF` (1455) | Pagefile quota exceeded |
| `ERROR_TIMEOUT` | `0x05B4` (1460) | Timed out |
| `RPC_S_SERVER_UNAVAILABLE` | `0x06BA` (1722) | RPC server unavailable |
| `ERROR_ACCOUNT_LOCKED_OUT` | `0x0775` (1909) | Account locked out |
| `ERROR_BAD_USERNAME` | `0x089A` (2202) | Invalid user name |
| `ERROR_NOT_CONNECTED` | `0x08CA` (2250) | Not connected to the network |
| `ERROR_OPEN_FILES` | `0x0961` (2401) | Files are still open |
| `ERROR_ACTIVE_CONNECTIONS` | `0x0962` (2402) | Connections are still active |
| `ERROR_DEVICE_IN_USE` | `0x0964` (2404) | Device in use |

There are thousands of error codes in total. Only the most common ones are collected here. For a code not listed, you can convert it to text with `FormatMessageW`. `GetLastError()` must be called immediately after an API fails — if another API is called in between, the value can change.
