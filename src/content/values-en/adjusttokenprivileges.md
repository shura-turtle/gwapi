---
title: "AdjustTokenPrivileges Values"
api: "AdjustTokenPrivileges"
slug_ref: "adjusttokenprivileges"
---

All the values used on this page are collected here — no need to look elsewhere.

## Attributes in TOKEN_PRIVILEGES — all SE_PRIVILEGE_* values

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x00000000` | Privilege disabled (disable) |
| `SE_PRIVILEGE_ENABLED_BY_DEFAULT` | `0x00000001` | Enabled by default |
| `SE_PRIVILEGE_ENABLED` | `0x00000002` | Enabled (enable) — the most commonly used |
| `SE_PRIVILEGE_REMOVED` | `0x00000004` | Removed from the token for good (cannot be added back) |
| `SE_PRIVILEGE_USED_FOR_ACCESS` | `0x80000000` | Was used in an access check (appears only in the result) |

A privilege can only be enabled if it is present in the token. If you ask to enable one that is not there, the API may appear to succeed while `GetLastError()` returns `ERROR_NOT_ALL_ASSIGNED` (1300) — you must check for that.

## Privilege names — the strings to pass to LookupPrivilegeValueW

| Name | Value | Meaning |
|---|---|---|
| `SE_DEBUG_NAME` | `"SeDebugPrivilege"` | Permission to open all other processes (debugger/admin) |
| `SE_BACKUP_NAME` | `"SeBackupPrivilege"` | Permission to read files bypassing access checks (backup) |
| `SE_RESTORE_NAME` | `"SeRestorePrivilege"` | Permission to write files bypassing access checks (restore) |
| `SE_TAKE_OWNERSHIP_NAME` | `"SeTakeOwnershipPrivilege"` | Permission to forcibly take ownership of an object |
| `SE_LOAD_DRIVER_NAME` | `"SeLoadDriverPrivilege"` | Permission to load a kernel driver |
| `SE_SHUTDOWN_NAME` | `"SeShutdownPrivilege"` | Permission to shut down the machine |
| `SE_SYSTEMTIME_NAME` | `"SeSystemtimePrivilege"` | Permission to change the system time |
| `SE_INC_BASE_PRIORITY_NAME` | `"SeIncreaseBasePriorityPrivilege"` | Permission to raise priority to the highest level |
| `SE_INCREASE_QUOTA_NAME` | `"SeIncreaseQuotaPrivilege"` | Permission to increase quotas |
| `SE_ASSIGNPRIMARYTOKEN_NAME` | `"SeAssignPrimaryTokenPrivilege"` | Permission to assign a primary token |
| `SE_TCB_NAME` | `"SeTcbPrivilege"` | Permission to act as part of the operating system |
| `SE_SECURITY_NAME` | `"SeSecurityPrivilege"` | Permission to manage the audit log |
| `SE_IMPERSONATE_NAME` | `"SeImpersonatePrivilege"` | Permission to impersonate a client |
| `SE_CREATE_GLOBAL_NAME` | `"SeCreateGlobalPrivilege"` | Permission to create objects in the global namespace |
| `SE_LOCK_MEMORY_NAME` | `"SeLockMemoryPrivilege"` | Permission to lock physical memory (large pages) |
| `SE_PROF_SINGLE_PROCESS_NAME` | `"SeProfileSingleProcessPrivilege"` | Permission to profile a single process |
| `SE_SYSTEM_PROFILE_NAME` | `"SeSystemProfilePrivilege"` | Permission to profile the whole system |
| `SE_REMOTE_SHUTDOWN_NAME` | `"SeRemoteShutdownPrivilege"` | Permission to shut down from another machine |
| `SE_UNDOCK_NAME` | `"SeUndockPrivilege"` | Permission to undock a laptop from its dock |
| `SE_MANAGE_VOLUME_NAME` | `"SeManageVolumePrivilege"` | Permission to manage volumes |
| `SE_AUDIT_NAME` | `"SeAuditPrivilege"` | Permission to generate audit records |
| `SE_CREATE_TOKEN_NAME` | `"SeCreateTokenPrivilege"` | Permission to create a new token |
| `SE_ENABLE_DELEGATION_NAME` | `"SeEnableDelegationPrivilege"` | Permission to enable delegation |
| `SE_CHANGE_NOTIFY_NAME` | `"SeChangeNotifyPrivilege"` | Permission to bypass folder change notification checks (every user has it) |

## Access required when opening TokenHandle — TOKEN_*

| Name | Hex | Meaning |
|---|---|---|
| `TOKEN_ASSIGN_PRIMARY` | `0x0001` | Permission to assign as a process's primary token |
| `TOKEN_DUPLICATE` | `0x0002` | Permission to duplicate a token |
| `TOKEN_IMPERSONATE` | `0x0004` | Permission to impersonate |
| `TOKEN_QUERY` | `0x0008` | Permission to query token information |
| `TOKEN_QUERY_SOURCE` | `0x0010` | Permission to query the token source |
| `TOKEN_ADJUST_PRIVILEGES` | `0x0020` | Permission to enable/disable privileges |
| `TOKEN_ADJUST_GROUPS` | `0x0040` | Permission to change groups |
| `TOKEN_ADJUST_DEFAULT` | `0x0080` | Permission to change the default owner/DACL |
| `TOKEN_ADJUST_SESSIONID` | `0x0100` | Permission to change the session ID |
| `TOKEN_ALL_ACCESS` | `0xF01FF` | All permissions |
| `TOKEN_READ` | `0x20008` | READ_CONTROL \| TOKEN_QUERY |
| `TOKEN_WRITE` | `0x200E0` | READ_CONTROL \| ADJUST_PRIVILEGES \| ADJUST_GROUPS \| ADJUST_DEFAULT |
| `TOKEN_EXECUTE` | `0x20000` | READ_CONTROL only |
