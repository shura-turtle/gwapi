---
title: "NtAdjustPrivilegesToken values"
api: "NtAdjustPrivilegesToken"
slug_ref: "ntadjustprivilegestoken"
---

All the values used on this page are collected here — no need to look elsewhere.

## LUID_AND_ATTRIBUTES.Attributes — privilege state

| Name | Hex | Meaning |
|---|---|---|
| `SE_PRIVILEGE_ENABLED_BY_DEFAULT` | `0x00000001` | Enabled by default |
| `SE_PRIVILEGE_ENABLED` | `0x00000002` | Enabled |
| `SE_PRIVILEGE_REMOVED` | `0x00000004` | Removed |
| `SE_PRIVILEGE_USED_FOR_ACCESS` | `0x80000000` | Used during an access check |

## Common privilege LUIDs

| Name | Hex | Meaning |
|---|---|---|
| `SeCreateTokenPrivilege` | `2` | Create a token |
| `SeAssignPrimaryTokenPrivilege` | `3` | Assign a primary token |
| `SeLockMemoryPrivilege` | `4` | Memory lock |
| `SeIncreaseQuotaPrivilege` | `5` | Increase quotas |
| `SeMachineAccountPrivilege` | `6` | Machine account |
| `SeTcbPrivilege` | `7` | TCB — the highest privilege |
| `SeSecurityPrivilege` | `8` | Security log |
| `SeTakeOwnershipPrivilege` | `9` | Take ownership |
| `SeLoadDriverPrivilege` | `10` | Load a driver |
| `SeSystemProfilePrivilege` | `11` | System profile |
| `SeSystemtimePrivilege` | `12` | Change the system time |
| `SeProfileSingleProcessPrivilege` | `13` | Process profile |
| `SeIncreaseBasePriorityPrivilege` | `14` | Increase base priority |
| `SeCreatePagefilePrivilege` | `15` | Create a pagefile |
| `SeCreatePermanentPrivilege` | `16` | Permanent object |
| `SeBackupPrivilege` | `17` | Backup — read all files |
| `SeRestorePrivilege` | `18` | Restore — write all files |
| `SeShutdownPrivilege` | `19` | Shutdown |
| `SeDebugPrivilege` | `20` | Debug — open any process |
| `SeAuditPrivilege` | `21` | Audit |
| `SeSystemEnvironmentPrivilege` | `22` | System environment |
| `SeChangeNotifyPrivilege` | `23` | Change notify (everyone has it) |
| `SeRemoteShutdownPrivilege` | `24` | Remote shutdown |
| `SeUndockPrivilege` | `25` | Undock |
| `SeSyncAgentPrivilege` | `26` | Sync agent |
| `SeEnableDelegationPrivilege` | `27` | Delegation |
| `SeManageVolumePrivilege` | `28` | Manage volumes |
| `SeImpersonatePrivilege` | `29` | Impersonate |
| `SeCreateGlobalPrivilege` | `30` | Create global objects |
