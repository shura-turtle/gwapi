---
name: TOKEN_INFORMATION_CLASS
header: winnt.h (Windows.h)
summary: >-
  GetTokenInformation/SetTokenInformation မှာ ဘာအချက်အလက် တောင်းလဲ ရွေးတဲ့ enum။
related: [GetTokenInformation, SetTokenInformation, NtQueryInformationToken]
last_updated: "2026-12-31"
---

Token ကနေ တစ်ခုချင်း: user SID, privileges, elevation။ Struct ပုံစံ class အလိုက် ပြောင်း; two-call pattern နဲ့ အရွယ်မေး။

## Values (တန်ဖိုးများ)

| Value | Name | Meaning |
|---|---|---|
| `1` | `TokenUser` | User SID (TOKEN_USER) |
| `2` | `TokenGroups` | Group SID စာရင်း (TOKEN_GROUPS) |
| `3` | `TokenPrivileges` | Privilege စာရင်း (TOKEN_PRIVILEGES) |
| `4` | `TokenOwner` | Owner SID |
| `5` | `TokenPrimaryGroup` | Primary group SID |
| `6` | `TokenDefaultDacl` | Default DACL |
| `7` | `TokenSource` | Token source (TOKEN_SOURCE) |
| `8` | `TokenType` | TokenPrimary / TokenImpersonation |
| `9` | `TokenImpersonationLevel` | Impersonation အဆင့် |
| `10` | `TokenStatistics` | Token statistics |
| `11` | `TokenRestrictedSids` | Restricted SID စာရင်း |
| `12` | `TokenSessionId` | Session ID |
| `13` | `TokenGroupsAndPrivileges` | Group + privilege ပေါင်း |
| `14` | `TokenSessionReference` | Session reference (kernel သုံး) |
| `15` | `TokenSandBoxInert` | Sandbox inert လား |
| `16` | `TokenAuditPolicy` | Audit policy |
| `17` | `TokenOrigin` | Logon origin LUID |
| `18` | `TokenElevationType` | Default / Full / Limited (UAC) |
| `19` | `TokenLinkedToken` | UAC linked token handle |
| `20` | `TokenElevation` | Elevated ဖြစ်နေလား (TOKEN_ELEVATION) |
| `21` | `TokenHasRestrictions` | Restriction ရှိလား |
| `22` | `TokenAccessInformation` | Access အချက်အလက် အစုံ |
| `23` | `TokenVirtualizationAllowed` | Virtualization ခွင့်ပြုလား |
| `24` | `TokenVirtualizationEnabled` | Virtualization ဖွင့်ထားလား |
| `25` | `TokenIntegrityLevel` | Integrity level SID (Low/Medium/High/System) |
| `26` | `TokenUIAccess` | UIAccess flag |
| `27` | `TokenMandatoryPolicy` | Mandatory label policy |
| `28` | `TokenLogonSid` | Logon SID |
| `29` | `TokenIsAppContainer` | AppContainer token လား |
| `30` | `TokenCapabilities` | Capability SID စာရင်း |
| `31` | `TokenAppContainerSid` | AppContainer SID |
| `32` | `TokenAppContainerNumber` | AppContainer နံပါတ် |
| `33` | `TokenUserClaimAttributes` | User claim attributes |
| `34` | `TokenDeviceClaimAttributes` | Device claim attributes |
| `35` | `TokenRestrictedUserClaimAttributes` | Restricted user claim |
| `36` | `TokenRestrictedDeviceClaimAttributes` | Restricted device claim |
| `37` | `TokenDeviceGroups` | Device group SID စာရင်း |
| `38` | `TokenRestrictedDeviceGroups` | Restricted device group |
| `39` | `TokenSecurityAttributes` | Security attributes |
| `40` | `TokenIsRestricted` | Restricted token လား |
| `41` | `TokenProcessTrustLevel` | Process trust level |
| `42` | `TokenPrivateNameSpace` | Private namespace |
| `43` | `TokenSingletonAttributes` | Singleton attributes |
| `44` | `TokenBnoIsolation` | BNO isolation |
| `45` | `TokenChildProcessFlags` | Child process flag တွေ |
| `46` | `TokenIsLessPrivilegedAppContainer` | LPAC token လား |
| `47` | `TokenIsSandboxed` | Sandboxed လား |
| `48` | `TokenOriginatingProcessTrustLevel` | မူရင်း process trust level |
| `49` | `MaxTokenInfoClass` | အဆုံးမှတ် (မသုံးရ) |

## Pitfalls (သတိထားစရာ)

- TokenElevationType က Limited ဆိုရင် UAC split token — TokenLinkedToken နဲ့ full token ကို ရတယ်။
- SetTokenInformation နဲ့ ပြင်လို့ရတာက class အနည်းငယ်ပဲ (SessionId, VirtualizationEnabled စသည်)။
