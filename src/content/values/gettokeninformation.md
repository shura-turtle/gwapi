---
title: "GetTokenInformation တန်ဖိုးများ"
api: "GetTokenInformation"
slug_ref: "gettokeninformation"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## TokenInformationClass — အမျိုးအစား အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `TokenUser` | `0x1 (1)` | User SID |
| `TokenGroups` | `0x2 (2)` | Group SID များ |
| `TokenPrivileges` | `0x3 (3)` | Privilege များ |
| `TokenOwner` | `0x4 (4)` | Default owner SID |
| `TokenPrimaryGroup` | `0x5 (5)` | Primary group SID |
| `TokenDefaultDacl` | `0x6 (6)` | Default DACL |
| `TokenSource` | `0x7 (7)` | Token source |
| `TokenType` | `0x8 (8)` | Token အမျိုးအစား (primary/impersonation) |
| `TokenImpersonationLevel` | `0x9 (9)` | Impersonation အဆင့် |
| `TokenStatistics` | `0xA (10)` | Token စာရင်းအင်း |
| `TokenRestrictedSids` | `0xB (11)` | Restricted SID များ |
| `TokenSessionId` | `0xC (12)` | Session ID |
| `TokenGroupsAndPrivileges` | `0xD (13)` | Group + privilege |
| `TokenSessionReference` | `0xE (14)` | Session reference |
| `TokenSandBoxInert` | `0xF (15)` | Sandbox inert လား |
| `TokenAuditPolicy` | `0x10 (16)` | Audit policy |
| `TokenOrigin` | `0x11 (17)` | Token မူလ |
| `TokenElevationType` | `0x12 (18)` | Elevation အမျိုးအစား |
| `TokenLinkedToken` | `0x13 (19)` | ဆက်စပ် token (UAC) |
| `TokenElevation` | `0x14 (20)` | Elevated ဖြစ်လား |
| `TokenHasRestrictions` | `0x15 (21)` | ကန့်သတ်ချက် ရှိလား |
| `TokenAccessInformation` | `0x16 (22)` | Access အချက်အလက် |
| `TokenVirtualizationAllowed` | `0x17 (23)` | Virtualization ရလား |
| `TokenVirtualizationEnabled` | `0x18 (24)` | Virtualization ဖွင့်ထားလား |
| `TokenIntegrityLevel` | `0x19 (25)` | Integrity level |
| `TokenUIAccess` | `0x1A (26)` | UI access ရှိလား |
| `TokenMandatoryPolicy` | `0x1B (27)` | Mandatory policy |
| `TokenLogonSid` | `0x1C (28)` | Logon SID |
| `TokenIsAppContainer` | `0x1D (29)` | AppContainer လား |
| `TokenCapabilities` | `0x1E (30)` | Capability များ |
| `TokenAppContainerSid` | `0x1F (31)` | AppContainer SID |
| `TokenAppContainerNumber` | `0x20 (32)` | AppContainer နံပါတ် |
| `TokenUserClaimAttributes` | `0x21 (33)` | User claim |
| `TokenDeviceClaimAttributes` | `0x22 (34)` | Device claim |
| `TokenRestrictedUserClaimAttributes` | `0x23 (35)` | Restricted user claim |
| `TokenRestrictedDeviceClaimAttributes` | `0x24 (36)` | Restricted device claim |
| `TokenDeviceGroups` | `0x25 (37)` | Device group များ |
| `TokenRestrictedDeviceGroups` | `0x26 (38)` | Restricted device group |
| `TokenSecurityAttributes` | `0x27 (39)` | Security attribute များ |
| `TokenIsRestricted` | `0x28 (40)` | Restricted token လား |
| `TokenProcessTrustLevel` | `0x29 (41)` | Process trust level |
| `TokenPrivateNameSpace` | `0x2A (42)` | Private namespace |
| `TokenSingletonAttributes` | `0x2B (43)` | Singleton attribute |
| `TokenBnoIsolation` | `0x2C (44)` | BNO isolation |
| `TokenChildProcessFlags` | `0x2D (45)` | Child process flag |
| `TokenIsLessPrivilegedAppContainer` | `0x2E (46)` | Less privileged AppContainer လား |
| `TokenIsSandboxed` | `0x2F (47)` | Sandbox ထဲမှာ လား |
| `TokenOriginatingProcessTrustLevel` | `0x30 (48)` | မူလ process trust level |

## ဆက်စပ် တန်ဖိုးများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `TokenElevationTypeDefault` | `0x1 (1)` | Default (UAC မရှိ / admin မဟုတ်) |
| `TokenElevationTypeFull` | `0x2 (2)` | Elevated token အပြည့် |
| `TokenElevationTypeLimited` | `0x3 (3)` | Limited token (UAC) |
| `TokenPrimary` | `0x1 (1)` | Primary token |
| `TokenImpersonation` | `0x2 (2)` | Impersonation token |
| `SecurityAnonymous` | `0x0 (0)` | Anonymous |
| `SecurityIdentification` | `0x1 (1)` | Identification |
| `SecurityImpersonation` | `0x2 (2)` | Impersonation |
| `SecurityDelegation` | `0x3 (3)` | Delegation |
| `SECURITY_MANDATORY_UNTRUSTED_RID` | `0x0000` | Untrusted integrity |
| `SECURITY_MANDATORY_LOW_RID` | `0x1000` | Low integrity |
| `SECURITY_MANDATORY_MEDIUM_RID` | `0x2000` | Medium integrity (ပုံမှန် user) |
| `SECURITY_MANDATORY_MEDIUM_PLUS_RID` | `0x2100` | Medium-plus |
| `SECURITY_MANDATORY_HIGH_RID` | `0x3000` | High integrity (admin) |
| `SECURITY_MANDATORY_SYSTEM_RID` | `0x4000` | System integrity |
| `SECURITY_MANDATORY_PROTECTED_PROCESS_RID` | `0x5000` | Protected process |
