---
title: "LookupPrivilegeNameW values"
api: "LookupPrivilegeNameW"
slug_ref: "lookupprivilegenamew"
---

All the values used on this page are collected here — no need to look anywhere else.

## LUID struct

```c
typedef struct _LUID {
  DWORD LowPart;   /* low 32 bits */
  LONG  HighPart;  /* high 32 bits */
} LUID;
```

Each privilege is recorded with a 64-bit number (LUID = Locally Unique Identifier). For example, the LUID of SeDebugPrivilege is normally LowPart=20, HighPart=0 (but do not hard-code it — convert from the name with LookupPrivilegeValueW).

## Common Se* privilege names

| Privilege name | Meaning / what it allows |
|---|---|
| `SeAssignPrimaryTokenPrivilege` | Assign a primary token to a process (CreateProcessAsUserW) |
| `SeAuditPrivilege` | Write security audit logs |
| `SeBackupPrivilege` | Read files bypassing permissions for backup |
| `SeChangeNotifyPrivilege` | Receive folder-change notifications + bypass traverse checking. Normally present for every user |
| `SeCreateGlobalPrivilege` | Create objects in the global namespace |
| `SeCreatePagefilePrivilege` | Create/resize the pagefile |
| `SeCreatePermanentPrivilege` | Create permanent objects (used by the system) |
| `SeCreateSymbolicLinkPrivilege` | Create symbolic links |
| `SeCreateTokenPrivilege` | Create a new token yourself (very dangerous, used by SYSTEM) |
| `SeDebugPrivilege` | Debug other processes — this is why an admin can open every process |
| `SeEnableDelegationPrivilege` | Mark an account as trusted for delegation |
| `SeImpersonatePrivilege` | Run impersonating another user |
| `SeIncreaseBasePriorityPrivilege` | Raise process priority |
| `SeIncreaseQuotaPrivilege` | Increase a process quota (needed for CreateProcessAsUserW) |
| `SeIncreaseWorkingSetPrivilege` | Increase a process working set (RAM usage) |
| `SeLoadDriverPrivilege` | Load/unload kernel drivers |
| `SeLockMemoryPrivilege` | Lock memory pages in RAM |
| `SeMachineAccountPrivilege` | Add a machine to a domain |
| `SeManageVolumePrivilege` | Manage volumes (defrag and so on) |
| `SeProfileSingleProcessPrivilege` | Profile a single process |
| `SeRelabelPrivilege` | Modify an object's integrity level |
| `SeRemoteShutdownPrivilege` | Shut down a machine over the network |
| `SeRestorePrivilege` | Write files bypassing permissions for restore + set the owner |
| `SeSecurityPrivilege` | Read/clear the security log, manage SACLs |
| `SeShutdownPrivilege` | Shut down this machine |
| `SeSyncAgentPrivilege` | Act as a directory sync agent (domain controller) |
| `SeSystemEnvironmentPrivilege` | Modify firmware environment variables |
| `SeSystemProfilePrivilege` | Profile the whole system |
| `SeSystemtimePrivilege` | Change the machine clock |
| `SeTakeOwnershipPrivilege` | Take ownership of a file/object |
| `SeTcbPrivilege` | Act as part of the OS (the highest, used by SYSTEM) |
| `SeTimeZonePrivilege` | Change the time zone |
| `SeTrustedCredManAccessPrivilege` | Access Credential Manager as a trusted caller |
| `SeUndockPrivilege` | Undock a laptop from its dock |
| `SeUnsolicitedInputPrivilege` | Read unsolicited input from a terminal (legacy) |
| `SeDelegateSessionUserImpersonatePrivilege` | Impersonate a session user with delegation |
