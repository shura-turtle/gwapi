---
title: "NtQueryInformationToken တန်ဖိုးများ"
api: "NtQueryInformationToken"
slug_ref: "ntqueryinformationtoken"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## TokenInformationClass — အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `TokenUser` | `1` | ဘယ်သူ့ token လဲ (SID) |
| `TokenGroups` | `2` | Group SID စာရင်း |
| `TokenPrivileges` | `3` | Privilege စာရင်း |
| `TokenOwner` | `4` | ပိုင်ရှင် SID |
| `TokenPrimaryGroup` | `5` | Primary group SID |
| `TokenDefaultDacl` | `6` | Default DACL |
| `TokenSource` | `7` | Token အရင်းအမြစ် |
| `TokenType` | `8` | Primary လား impersonation လား |
| `TokenImpersonationLevel` | `9` | Impersonation အဆင့် |
| `TokenStatistics` | `10` | Token စာရင်းအင်း (AuthenticationId စသည်) |
| `TokenRestrictedSids` | `11` | Restricted SID တွေ |
| `TokenSessionId` | `12` | Session နံပါတ် |
| `TokenGroupsAndPrivileges` | `13` | Group + privilege စုပြီး |
| `TokenSessionReference` | `14` | Session reference |
| `TokenSandBoxInert` | `15` | Sandbox inert လား |
| `TokenAuditPolicy` | `16` | Audit policy |
| `TokenOrigin` | `17` | Logon အရင်းအမြစ် |
| `TokenElevationType` | `18` | Elevation အမျိုးအစား (Vista+) |
| `TokenLinkedToken` | `19` | ဆက်နေတဲ့ token (UAC အတွဲ) |
| `TokenElevation` | `20` | Elevated (admin အခွင့်နဲ့) လား |
| `TokenHasRestrictions` | `21` | ကန့်သတ်ချက် ရှိလား |
| `TokenAccessInformation` | `22` | Access အချက်အလက် စု |
| `TokenVirtualizationAllowed` | `23` | Virtualization ရလား |
| `TokenVirtualizationEnabled` | `24` | Virtualization ဖွင့်ထားလား |
| `TokenIntegrityLevel` | `25` | Integrity level (Low/Medium/High/System) |
| `TokenUIAccess` | `26` | UIAccess flag |
| `TokenMandatoryPolicy` | `27` | Mandatory policy |
| `TokenLogonSid` | `28` | Logon SID |
| `TokenIsAppContainer` | `29` | AppContainer လား |
| `TokenCapabilities` | `30` | Capability SID တွေ |
| `TokenAppContainerSid` | `31` | AppContainer SID |
| `TokenAppContainerNumber` | `32` | AppContainer နံပါတ် |
| `TokenUserClaimAttributes` | `33` | User claim |
| `TokenDeviceClaimAttributes` | `34` | Device claim |
| `TokenRestrictedUserClaimAttributes` | `35` | Restricted user claim |
| `TokenRestrictedDeviceClaimAttributes` | `36` | Restricted device claim |
| `TokenDeviceGroups` | `37` | Device group |
| `TokenRestrictedDeviceGroups` | `38` | Restricted device group |
| `TokenSecurityAttributes` | `39` | Security attribute |
| `TokenIsRestricted` | `40` | Restricted token လား |
