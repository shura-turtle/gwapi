---
title: "SetTokenInformation Values"
api: "SetTokenInformation"
slug_ref: "settokeninformation"
---

All the values used on this page are collected here — no need to look elsewhere.

## TOKEN_INFORMATION_CLASS enum (complete)

The "Settable" column says whether this API can set it. The ones that cannot are read-only via GetTokenInformation.

| Value name | Number | Settable | Meaning |
|---|---|---|---|
| `TokenUser` | 1 | No | SID of the user who owns the token |
| `TokenGroups` | 2 | No | List of group SIDs it belongs to |
| `TokenPrivileges` | 3 | No | List of privileges |
| `TokenOwner` | 4 | Yes | Owner SID for newly created objects (needs TOKEN_ADJUST_DEFAULT) |
| `TokenPrimaryGroup` | 5 | Yes | Primary group SID (needs TOKEN_ADJUST_DEFAULT) |
| `TokenDefaultDacl` | 6 | Yes | Default DACL for newly created objects (needs TOKEN_ADJUST_DEFAULT) |
| `TokenSource` | 7 | No | Where the token was issued from (source name + LUID) |
| `TokenType` | 8 | No | Primary or impersonation |
| `TokenImpersonationLevel` | 9 | No | Impersonation level (0–3) |
| `TokenStatistics` | 10 | No | Token statistics |
| `TokenRestrictedSids` | 11 | No | List of restricted SIDs (restricted tokens only) |
| `TokenSessionId` | 12 | Yes | Which session it is in. Needs SeTcbPrivilege + TOKEN_ADJUST_SESSIONID |
| `TokenGroupsAndPrivileges` | 13 | No | Groups + privileges + restricted SIDs, all at once |
| `TokenSessionReference` | 14 | No | Session reference (internal system use) |
| `TokenSandBoxInert` | 15 | Yes | Sandbox inert flag (DWORD 0/1) |
| `TokenAuditPolicy` | 16 | Yes | Per-user audit policy (needs SeSecurityPrivilege) |
| `TokenOrigin` | 17 | Yes | Logon session origin LUID (needs SeTcbPrivilege) |
| `TokenElevationType` | 18 | No | UAC elevation type (default/full/limited) |
| `TokenLinkedToken` | 19 | No | The UAC paired token (admin ↔ limited) |
| `TokenElevation` | 20 | No | Whether it is elevated (0/1) |
| `TokenHasRestrictions` | 21 | No | Whether it is a restricted token |
| `TokenAccessInformation` | 22 | No | Information gathered for access checks |
| `TokenVirtualizationAllowed` | 23 | Yes | Whether UAC file/registry virtualization is allowed (DWORD 0/1) |
| `TokenVirtualizationEnabled` | 24 | Yes | Whether virtualization is enabled (DWORD 0/1) |
| `TokenIntegrityLevel` | 25 | Yes | Integrity level SID (Low/Medium/High/System). Can only be lowered, not raised |
| `TokenUIAccess` | 26 | Yes | UIAccess flag — permission to control other windows (needs SeTcbPrivilege) |
| `TokenMandatoryPolicy` | 27 | Yes | Mandatory integrity policy |
| `TokenLogonSid` | 28 | No | Logon session SID |
| `TokenIsAppContainer` | 29 | No | Whether it is an AppContainer token |
| `TokenCapabilities` | 30 | No | List of capability SIDs (AppContainer) |
| `TokenAppContainerSid` | 31 | No | AppContainer SID |
| `TokenAppContainerNumber` | 32 | No | AppContainer number |
| `TokenUserClaimAttributes` | 33 | No | User claim attributes (dynamic access control) |
| `TokenDeviceClaimAttributes` | 34 | No | Device claim attributes |
| `TokenRestrictedUserClaimAttributes` | 35 | No | Restricted user claims |
| `TokenRestrictedDeviceClaimAttributes` | 36 | No | Restricted device claims |
| `TokenDeviceGroups` | 37 | No | List of device group SIDs |
| `TokenRestrictedDeviceGroups` | 38 | No | Restricted device groups |
| `TokenSecurityAttributes` | 39 | Yes | Security attributes (needs SeTcbPrivilege) |
| `TokenIsRestricted` | 40 | No | Whether it is a restricted token (same as IsTokenRestricted) |
| `TokenProcessTrustLevel` | 41 | No | Process trust level (protected process) |
| `TokenPrivateNameSpace` | 42 | Yes | Private namespace flag (DWORD 0/1) |
| `TokenSingletonAttributes` | 43 | No | Singleton attributes |
| `TokenBnoIsolation` | 44 | No | BNO isolation information |
| `TokenChildProcessFlags` | 45 | Yes | Child process restriction flags |
| `TokenIsLessPrivilegedAppContainer` | 46 | No | Whether it is an LPAC token |
| `TokenIsSandboxed` | 47 | No | Whether it is a sandboxed token |
| `MaxTokenInfoClass` | 48 | — | End marker of the enum, not for actual use |

## Token handle access — TOKEN_* values (complete)

The rights you request when opening a token handle.

| Name | Hex | Meaning |
|---|---|---|
| `TOKEN_ASSIGN_PRIMARY` | `0x0001` | Permission to assign it as a process's primary token |
| `TOKEN_DUPLICATE` | `0x0002` | Permission to duplicate the token |
| `TOKEN_IMPERSONATE` | `0x0004` | Permission to run impersonating this token |
| `TOKEN_QUERY` | `0x0008` | Permission to read token information |
| `TOKEN_QUERY_SOURCE` | `0x0010` | Permission to read the token source |
| `TOKEN_ADJUST_PRIVILEGES` | `0x0020` | Permission to enable/disable privileges (AdjustTokenPrivileges) |
| `TOKEN_ADJUST_GROUPS` | `0x0040` | Permission to enable/disable groups (AdjustTokenGroups) |
| `TOKEN_ADJUST_DEFAULT` | `0x0080` | Permission to change owner/primary group/default DACL |
| `TOKEN_ADJUST_SESSIONID` | `0x0100` | Permission to change the session ID (also needs SeTcbPrivilege) |
| `TOKEN_READ` | `0x00020008` | READ_CONTROL \| TOKEN_QUERY |
| `TOKEN_WRITE` | `0x000200E0` | READ_CONTROL \| TOKEN_ADJUST_PRIVILEGES \| TOKEN_ADJUST_GROUPS \| TOKEN_ADJUST_DEFAULT |
| `TOKEN_EXECUTE` | `0x00020004` | READ_CONTROL \| TOKEN_IMPERSONATE |
| `TOKEN_ALL_ACCESS` | `0x000F01FF` | All the token access above + standard rights. Don't request it if you don't need it |

## TokenType values (when reading class 8)

| Value name | Number | Meaning |
|---|---|---|
| `TokenPrimary` | 1 | The process's own token |
| `TokenImpersonation` | 2 | A token a thread is temporarily wearing |

## TokenElevationType values (when reading class 18)

| Value name | Number | Meaning |
|---|---|---|
| `TokenElevationTypeDefault` | 1 | Not split by UAC (one normal token) |
| `TokenElevationTypeFull` | 2 | Elevated admin token (full) |
| `TokenElevationTypeLimited` | 3 | Token reduced by UAC (admin, but with reduced rights) |
