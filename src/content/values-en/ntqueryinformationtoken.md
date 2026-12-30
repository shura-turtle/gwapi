---
title: "NtQueryInformationToken values"
api: "NtQueryInformationToken"
slug_ref: "ntqueryinformationtoken"
---

All the values used on this page are collected here — no need to look elsewhere.

## TokenInformationClass — all classes

| Name | Hex | Meaning |
|---|---|---|
| `TokenUser` | `1` | Whose token it is (SID) |
| `TokenGroups` | `2` | List of group SIDs |
| `TokenPrivileges` | `3` | List of privileges |
| `TokenOwner` | `4` | Owner SID |
| `TokenPrimaryGroup` | `5` | Primary group SID |
| `TokenDefaultDacl` | `6` | Default DACL |
| `TokenSource` | `7` | Token source |
| `TokenType` | `8` | Primary or impersonation |
| `TokenImpersonationLevel` | `9` | Impersonation level |
| `TokenStatistics` | `10` | Token statistics (AuthenticationId, etc.) |
| `TokenRestrictedSids` | `11` | Restricted SIDs |
| `TokenSessionId` | `12` | Session number |
| `TokenGroupsAndPrivileges` | `13` | Groups + privileges combined |
| `TokenSessionReference` | `14` | Session reference |
| `TokenSandBoxInert` | `15` | Whether the sandbox is inert |
| `TokenAuditPolicy` | `16` | Audit policy |
| `TokenOrigin` | `17` | Logon source |
| `TokenElevationType` | `18` | Elevation type (Vista+) |
| `TokenLinkedToken` | `19` | Linked token (UAC pair) |
| `TokenElevation` | `20` | Whether elevated (with admin rights) |
| `TokenHasRestrictions` | `21` | Whether restrictions exist |
| `TokenAccessInformation` | `22` | Combined access information |
| `TokenVirtualizationAllowed` | `23` | Whether virtualization is allowed |
| `TokenVirtualizationEnabled` | `24` | Whether virtualization is enabled |
| `TokenIntegrityLevel` | `25` | Integrity level (Low/Medium/High/System) |
| `TokenUIAccess` | `26` | UIAccess flag |
| `TokenMandatoryPolicy` | `27` | Mandatory policy |
| `TokenLogonSid` | `28` | Logon SID |
| `TokenIsAppContainer` | `29` | Whether it is an AppContainer |
| `TokenCapabilities` | `30` | Capability SIDs |
| `TokenAppContainerSid` | `31` | AppContainer SID |
| `TokenAppContainerNumber` | `32` | AppContainer number |
| `TokenUserClaimAttributes` | `33` | User claim |
| `TokenDeviceClaimAttributes` | `34` | Device claim |
| `TokenRestrictedUserClaimAttributes` | `35` | Restricted user claim |
| `TokenRestrictedDeviceClaimAttributes` | `36` | Restricted device claim |
| `TokenDeviceGroups` | `37` | Device group |
| `TokenRestrictedDeviceGroups` | `38` | Restricted device group |
| `TokenSecurityAttributes` | `39` | Security attribute |
| `TokenIsRestricted` | `40` | Whether it is a restricted token |
