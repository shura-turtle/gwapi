---
title: "LookupPrivilegeValueW values"
api: "LookupPrivilegeValueW"
slug_ref: "lookupprivilegevaluew"
---

All the values used on this page are collected here — no need to look anywhere else.

## Privilege names — main strings to pass in lpName

| Name | Value | Meaning |
|---|---|---|
| `SE_DEBUG_NAME` | `"SeDebugPrivilege"` | Open all other processes (debugger/admin) |
| `SE_BACKUP_NAME` | `"SeBackupPrivilege"` | Read files bypassing permissions (backup) |
| `SE_RESTORE_NAME` | `"SeRestorePrivilege"` | Write files bypassing permissions (restore) |
| `SE_TAKE_OWNERSHIP_NAME` | `"SeTakeOwnershipPrivilege"` | Forcibly take ownership of an object |
| `SE_LOAD_DRIVER_NAME` | `"SeLoadDriverPrivilege"` | Load kernel drivers |
| `SE_SHUTDOWN_NAME` | `"SeShutdownPrivilege"` | Shut down the machine |
| `SE_SYSTEMTIME_NAME` | `"SeSystemtimePrivilege"` | Modify the system time |
| `SE_INC_BASE_PRIORITY_NAME` | `"SeIncreaseBasePriorityPrivilege"` | Raise priority to the maximum |
| `SE_INCREASE_QUOTA_NAME` | `"SeIncreaseQuotaPrivilege"` | Increase quota |
| `SE_ASSIGNPRIMARYTOKEN_NAME` | `"SeAssignPrimaryTokenPrivilege"` | Assign a primary token |
| `SE_TCB_NAME` | `"SeTcbPrivilege"` | Act as part of the operating system |
| `SE_SECURITY_NAME` | `"SeSecurityPrivilege"` | Manage the audit log |
| `SE_IMPERSONATE_NAME` | `"SeImpersonatePrivilege"` | Impersonate a client |
| `SE_CREATE_GLOBAL_NAME` | `"SeCreateGlobalPrivilege"` | Create objects in the global namespace |
| `SE_LOCK_MEMORY_NAME` | `"SeLockMemoryPrivilege"` | Lock physical memory (large pages) |
| `SE_PROF_SINGLE_PROCESS_NAME` | `"SeProfileSingleProcessPrivilege"` | Profile a single process |
| `SE_SYSTEM_PROFILE_NAME` | `"SeSystemProfilePrivilege"` | Profile the whole system |
| `SE_REMOTE_SHUTDOWN_NAME` | `"SeRemoteShutdownPrivilege"` | Shut down from another machine |
| `SE_UNDOCK_NAME` | `"SeUndockPrivilege"` | Undock a laptop from its dock |
| `SE_MANAGE_VOLUME_NAME` | `"SeManageVolumePrivilege"` | Manage volumes |
| `SE_AUDIT_NAME` | `"SeAuditPrivilege"` | Generate audit records |
| `SE_CREATE_TOKEN_NAME` | `"SeCreateTokenPrivilege"` | Create a new token |
| `SE_ENABLE_DELEGATION_NAME` | `"SeEnableDelegationPrivilege"` | Enable delegation |
| `SE_CHANGE_NOTIFY_NAME` | `"SeChangeNotifyPrivilege"` | Bypass folder-change notifications (every user has it) |
