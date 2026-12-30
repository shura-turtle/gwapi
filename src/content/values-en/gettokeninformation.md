---
title: "GetTokenInformation values"
api: "GetTokenInformation"
slug_ref: "gettokeninformation"
---

All the values used on this page are collected here — no need to look anywhere else.

## TokenInformationClass — all types

| Name | Hex | Meaning |
|---|---|---|
| `TokenUser` | `0x1 (1)` | User SID |
| `TokenGroups` | `0x2 (2)` | Group SIDs |
| `TokenPrivileges` | `0x3 (3)` | Privileges |
| `TokenOwner` | `0x4 (4)` | Default owner SID |
| `TokenPrimaryGroup` | `0x5 (5)` | Primary group SID |
| `TokenDefaultDacl` | `0x6 (6)` | Default DACL |
| `TokenSource` | `0x7 (7)` | Token source |
| `TokenType` | `0x8 (8)` | Token type (primary/impersonation) |
| `TokenImpersonationLevel` | `0x9 (9)` | Impersonation level |
| `TokenStatistics` | `0xA (10)` | Token statistics |
| `TokenRestrictedSids` | `0xB (11)` | Restricted SIDs |
| `TokenSessionId` | `0xC (12)` | Session ID |
| `TokenGroupsAndPrivileges` | `0xD (13)` | Groups + privileges |
| `TokenSessionReference` | `0xE (14)` | Session reference |
| `TokenSandBoxInert` | `0xF (15)` | Whether sandbox inert |
| `TokenAuditPolicy` | `0x10 (16)` | Audit policy |
| `TokenOrigin` | `0x11 (17)` | Token origin |
| `TokenElevationType` | `0x12 (18)` | Elevation type |
| `TokenLinkedToken` | `0x13 (19)` | Linked token (UAC) |
| `TokenElevation` | `0x14 (20)` | Whether elevated |
| `TokenHasRestrictions` | `0x15 (21)` | Whether it has restrictions |
| `TokenAccessInformation` | `0x16 (22)` | Access information |
| `TokenVirtualizationAllowed` | `0x17 (23)` | Whether virtualization is allowed |
| `TokenVirtualizationEnabled` | `0x18 (24)` | Whether virtualization is enabled |
| `TokenIntegrityLevel` | `0x19 (25)` | Integrity level |
| `TokenUIAccess` | `0x1A (26)` | Whether it has UI access |
| `TokenMandatoryPolicy` | `0x1B (27)` | Mandatory policy |
| `TokenLogonSid` | `0x1C (28)` | Logon SID |
| `TokenIsAppContainer` | `0x1D (29)` | Whether AppContainer |
| `TokenCapabilities` | `0x1E (30)` | Capabilities |
| `TokenAppContainerSid` | `0x1F (31)` | AppContainer SID |
| `TokenAppContainerNumber` | `0x20 (32)` | AppContainer number |
| `TokenUserClaimAttributes` | `0x21 (33)` | User claims |
| `TokenDeviceClaimAttributes` | `0x22 (34)` | Device claims |
| `TokenRestrictedUserClaimAttributes` | `0x23 (35)` | Restricted user claims |
| `TokenRestrictedDeviceClaimAttributes` | `0x24 (36)` | Restricted device claims |
| `TokenDeviceGroups` | `0x25 (37)` | Device groups |
| `TokenRestrictedDeviceGroups` | `0x26 (38)` | Restricted device groups |
| `TokenSecurityAttributes` | `0x27 (39)` | Security attributes |
| `TokenIsRestricted` | `0x28 (40)` | Whether a restricted token |
| `TokenProcessTrustLevel` | `0x29 (41)` | Process trust level |
| `TokenPrivateNameSpace` | `0x2A (42)` | Private namespace |
| `TokenSingletonAttributes` | `0x2B (43)` | Singleton attributes |
| `TokenBnoIsolation` | `0x2C (44)` | BNO isolation |
| `TokenChildProcessFlags` | `0x2D (45)` | Child process flags |
| `TokenIsLessPrivilegedAppContainer` | `0x2E (46)` | Whether a less privileged AppContainer |
| `TokenIsSandboxed` | `0x2F (47)` | Whether sandboxed |
| `TokenOriginatingProcessTrustLevel` | `0x30 (48)` | Originating process trust level |

## Related values

| Name | Hex | Meaning |
|---|---|---|
| `TokenElevationTypeDefault` | `0x1 (1)` | Default (no UAC / not admin) |
| `TokenElevationTypeFull` | `0x2 (2)` | Full elevated token |
| `TokenElevationTypeLimited` | `0x3 (3)` | Limited token (UAC) |
| `TokenPrimary` | `0x1 (1)` | Primary token |
| `TokenImpersonation` | `0x2 (2)` | Impersonation token |
| `SecurityAnonymous` | `0x0 (0)` | Anonymous |
| `SecurityIdentification` | `0x1 (1)` | Identification |
| `SecurityImpersonation` | `0x2 (2)` | Impersonation |
| `SecurityDelegation` | `0x3 (3)` | Delegation |
| `SECURITY_MANDATORY_UNTRUSTED_RID` | `0x0000` | Untrusted integrity |
| `SECURITY_MANDATORY_LOW_RID` | `0x1000` | Low integrity |
| `SECURITY_MANDATORY_MEDIUM_RID` | `0x2000` | Medium integrity (normal user) |
| `SECURITY_MANDATORY_MEDIUM_PLUS_RID` | `0x2100` | Medium-plus |
| `SECURITY_MANDATORY_HIGH_RID` | `0x3000` | High integrity (admin) |
| `SECURITY_MANDATORY_SYSTEM_RID` | `0x4000` | System integrity |
| `SECURITY_MANDATORY_PROTECTED_PROCESS_RID` | `0x5000` | Protected process |
