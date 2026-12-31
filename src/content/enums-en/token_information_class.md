---
name: TOKEN_INFORMATION_CLASS
header: winnt.h (Windows.h)
summary: >-
  Enum selecting what GetTokenInformation/SetTokenInformation asks for.
related: [GetTokenInformation, SetTokenInformation, NtQueryInformationToken]
last_updated: "2026-12-31"
---

Ask a token for one thing at a time — user SID, privileges, elevation, and so on. Each class returns a different struct shape; ask the buffer size first with the two-call pattern.

## Values

| Value | Name | Meaning |
|---|---|---|
| `1` | `TokenUser` | User SID (TOKEN_USER) |
| `2` | `TokenGroups` | Group SIDs (TOKEN_GROUPS) |
| `3` | `TokenPrivileges` | Privileges (TOKEN_PRIVILEGES) |
| `4` | `TokenOwner` | Owner SID |
| `5` | `TokenPrimaryGroup` | Primary group SID |
| `6` | `TokenDefaultDacl` | Default DACL |
| `7` | `TokenSource` | Token source (TOKEN_SOURCE) |
| `8` | `TokenType` | TokenPrimary / TokenImpersonation |
| `9` | `TokenImpersonationLevel` | Impersonation level |
| `10` | `TokenStatistics` | Token statistics |
| `11` | `TokenRestrictedSids` | Restricted SIDs |
| `12` | `TokenSessionId` | Session ID |
| `13` | `TokenGroupsAndPrivileges` | Groups and privileges combined |
| `14` | `TokenSessionReference` | Session reference (kernel use) |
| `15` | `TokenSandBoxInert` | Is sandbox-inert |
| `16` | `TokenAuditPolicy` | Audit policy |
| `17` | `TokenOrigin` | Logon origin LUID |
| `18` | `TokenElevationType` | Default / Full / Limited (UAC) |
| `19` | `TokenLinkedToken` | UAC linked token handle |
| `20` | `TokenElevation` | Is elevated (TOKEN_ELEVATION) |
| `21` | `TokenHasRestrictions` | Has restrictions |
| `22` | `TokenAccessInformation` | Full access information |
| `23` | `TokenVirtualizationAllowed` | Virtualization allowed |
| `24` | `TokenVirtualizationEnabled` | Virtualization enabled |
| `25` | `TokenIntegrityLevel` | Integrity level SID (Low/Medium/High/System) |
| `26` | `TokenUIAccess` | UIAccess flag |
| `27` | `TokenMandatoryPolicy` | Mandatory label policy |
| `28` | `TokenLogonSid` | Logon SID |
| `29` | `TokenIsAppContainer` | Is an AppContainer token |
| `30` | `TokenCapabilities` | Capability SIDs |
| `31` | `TokenAppContainerSid` | AppContainer SID |
| `32` | `TokenAppContainerNumber` | AppContainer number |
| `33` | `TokenUserClaimAttributes` | User claim attributes |
| `34` | `TokenDeviceClaimAttributes` | Device claim attributes |
| `35` | `TokenRestrictedUserClaimAttributes` | Restricted user claims |
| `36` | `TokenRestrictedDeviceClaimAttributes` | Restricted device claims |
| `37` | `TokenDeviceGroups` | Device group SIDs |
| `38` | `TokenRestrictedDeviceGroups` | Restricted device groups |
| `39` | `TokenSecurityAttributes` | Security attributes |
| `40` | `TokenIsRestricted` | Is a restricted token |
| `41` | `TokenProcessTrustLevel` | Process trust level |
| `42` | `TokenPrivateNameSpace` | Private namespace |
| `43` | `TokenSingletonAttributes` | Singleton attributes |
| `44` | `TokenBnoIsolation` | BNO isolation |
| `45` | `TokenChildProcessFlags` | Child process flags |
| `46` | `TokenIsLessPrivilegedAppContainer` | Is a less-privileged AppContainer |
| `47` | `TokenIsSandboxed` | Is sandboxed |
| `48` | `TokenOriginatingProcessTrustLevel` | Originating process trust level |
| `49` | `MaxTokenInfoClass` | End marker (do not use) |

## Pitfalls

- TokenElevationType Limited means a UAC split token — TokenLinkedToken gets the full token.
- Only a few classes are settable via SetTokenInformation (SessionId, VirtualizationEnabled, etc.).
