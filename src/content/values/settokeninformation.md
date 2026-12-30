---
title: "SetTokenInformation တန်ဖိုးများ"
api: "SetTokenInformation"
slug_ref: "settokeninformation"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## TOKEN_INFORMATION_CLASS enum အကုန်

“ပြင်လို့ရ” ကော်လံက ဒီ API နဲ့ သတ်မှတ်လို့ရလား ဆိုတာပါ။ မရတာတွေက GetTokenInformation နဲ့ ဖတ်ဖို့သီးသန့်။

| တန်ဖိုးနာမည် | နံပါတ် | ပြင်လို့ရ | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|---|
| `TokenUser` | 1 | မရ | Token ပိုင်ရှင် user ရဲ့ SID |
| `TokenGroups` | 2 | မရ | ပါဝင်တဲ့ group SID စာရင်း |
| `TokenPrivileges` | 3 | မရ | Privilege စာရင်း |
| `TokenOwner` | 4 | ရ | အသစ်ဖန်တီးမယ့် object တွေရဲ့ ပိုင်ရှင် SID (TOKEN_ADJUST_DEFAULT လိုတယ်) |
| `TokenPrimaryGroup` | 5 | ရ | Primary group SID (TOKEN_ADJUST_DEFAULT လိုတယ်) |
| `TokenDefaultDacl` | 6 | ရ | အသစ်ဖန်တီးမယ့် object တွေအတွက် default DACL (TOKEN_ADJUST_DEFAULT လိုတယ်) |
| `TokenSource` | 7 | မရ | Token ကို ဘယ်ကထုတ်ပေးလဲ (source နာမည် + LUID) |
| `TokenType` | 8 | မရ | Primary လား impersonation လား |
| `TokenImpersonationLevel` | 9 | မရ | Impersonation အဆင့် (0–3) |
| `TokenStatistics` | 10 | မရ | Token စာရင်းအင်း အချက်အလက် |
| `TokenRestrictedSids` | 11 | မရ | Restricted SID စာရင်း (restricted token မှာပဲ) |
| `TokenSessionId` | 12 | ရ | ဘယ် session မှာလဲ။ SeTcbPrivilege + TOKEN_ADJUST_SESSIONID လိုတယ် |
| `TokenGroupsAndPrivileges` | 13 | မရ | Group + privilege + restricted SID အကုန် တစ်ခါတည်း |
| `TokenSessionReference` | 14 | မရ | Session reference (system အတွင်းသုံး) |
| `TokenSandBoxInert` | 15 | ရ | Sandbox inert အမှတ် (DWORD 0/1) |
| `TokenAuditPolicy` | 16 | ရ | Per-user audit policy (SeSecurityPrivilege လိုတယ်) |
| `TokenOrigin` | 17 | ရ | Logon session origin LUID (SeTcbPrivilege လိုတယ်) |
| `TokenElevationType` | 18 | မရ | UAC elevation အမျိုးအစား (default/full/limited) |
| `TokenLinkedToken` | 19 | မရ | UAC တွဲဖက် token (admin ↔ limited) |
| `TokenElevation` | 20 | မရ | Elevated ဖြစ်နေလား (0/1) |
| `TokenHasRestrictions` | 21 | မရ | Restricted token လား |
| `TokenAccessInformation` | 22 | မရ | Access စစ်ဆေးမှုအတွက် စုထားတဲ့ အချက်အလက် |
| `TokenVirtualizationAllowed` | 23 | ရ | UAC file/registry virtualization ခွင့်ပြုလား (DWORD 0/1) |
| `TokenVirtualizationEnabled` | 24 | ရ | Virtualization ဖွင့်ထားလား (DWORD 0/1) |
| `TokenIntegrityLevel` | 25 | ရ | Integrity level SID (Low/Medium/High/System). လျှော့လို့ပဲရတယ်၊ တင်လို့မရဘူး |
| `TokenUIAccess` | 26 | ရ | UIAccess အမှတ် — တခြား window တွေကို ထိန်းခွင့် (SeTcbPrivilege လိုတယ်) |
| `TokenMandatoryPolicy` | 27 | ရ | Mandatory integrity policy |
| `TokenLogonSid` | 28 | မရ | Logon session SID |
| `TokenIsAppContainer` | 29 | မရ | AppContainer token လား |
| `TokenCapabilities` | 30 | မရ | Capability SID စာရင်း (AppContainer) |
| `TokenAppContainerSid` | 31 | မရ | AppContainer SID |
| `TokenAppContainerNumber` | 32 | မရ | AppContainer နံပါတ် |
| `TokenUserClaimAttributes` | 33 | မရ | User claim attribute တွေ (dynamic access control) |
| `TokenDeviceClaimAttributes` | 34 | မရ | Device claim attribute တွေ |
| `TokenRestrictedUserClaimAttributes` | 35 | မရ | Restricted user claim တွေ |
| `TokenRestrictedDeviceClaimAttributes` | 36 | မရ | Restricted device claim တွေ |
| `TokenDeviceGroups` | 37 | မရ | Device group SID စာရင်း |
| `TokenRestrictedDeviceGroups` | 38 | မရ | Restricted device group တွေ |
| `TokenSecurityAttributes` | 39 | ရ | Security attribute တွေ (SeTcbPrivilege လိုတယ်) |
| `TokenIsRestricted` | 40 | မရ | Restricted token လား (IsTokenRestricted နဲ့ အတူတူ) |
| `TokenProcessTrustLevel` | 41 | မရ | Process trust level (protected process) |
| `TokenPrivateNameSpace` | 42 | ရ | Private namespace အမှတ် (DWORD 0/1) |
| `TokenSingletonAttributes` | 43 | မရ | Singleton attribute တွေ |
| `TokenBnoIsolation` | 44 | မရ | BNO isolation အချက်အလက် |
| `TokenChildProcessFlags` | 45 | ရ | Child process ကန့်သတ်ချက် flag တွေ |
| `TokenIsLessPrivilegedAppContainer` | 46 | မရ | LPAC token လား |
| `TokenIsSandboxed` | 47 | မရ | Sandboxed token လား |
| `MaxTokenInfoClass` | 48 | — | Enum အဆုံးအမှတ်၊ တကယ်သုံးဖို့ မဟုတ်ဘူး |

## Token handle access — TOKEN_* တန်ဖိုးအကုန်

Token handle ဖွင့်တဲ့အခါ တောင်းရတဲ့ လုပ်ခွင့်တွေ။

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `TOKEN_ASSIGN_PRIMARY` | `0x0001` | Process ရဲ့ primary token အဖြစ် တပ်ခွင့် |
| `TOKEN_DUPLICATE` | `0x0002` | Token ပွားယူခွင့် |
| `TOKEN_IMPERSONATE` | `0x0004` | ဒီ token အဖြစ် ဟန်ဆောင် run ခွင့် |
| `TOKEN_QUERY` | `0x0008` | Token အချက်အလက် ဖတ်ခွင့် |
| `TOKEN_QUERY_SOURCE` | `0x0010` | Token source ဖတ်ခွင့် |
| `TOKEN_ADJUST_PRIVILEGES` | `0x0020` | Privilege ဖွင့်/ပိတ်ခွင့် (AdjustTokenPrivileges) |
| `TOKEN_ADJUST_GROUPS` | `0x0040` | Group ဖွင့်/ပိတ်ခွင့် (AdjustTokenGroups) |
| `TOKEN_ADJUST_DEFAULT` | `0x0080` | Owner/primary group/default DACL ပြင်ခွင့် |
| `TOKEN_ADJUST_SESSIONID` | `0x0100` | Session ID ပြင်ခွင့် (SeTcbPrivilege ပါ လိုတယ်) |
| `TOKEN_READ` | `0x00020008` | READ_CONTROL \| TOKEN_QUERY |
| `TOKEN_WRITE` | `0x000200E0` | READ_CONTROL \| TOKEN_ADJUST_PRIVILEGES \| TOKEN_ADJUST_GROUPS \| TOKEN_ADJUST_DEFAULT |
| `TOKEN_EXECUTE` | `0x00020004` | READ_CONTROL \| TOKEN_IMPERSONATE |
| `TOKEN_ALL_ACCESS` | `0x000F01FF` | အပေါ်က token access အကုန် + standard rights။ မလိုရင် မတောင်းနဲ့ |

## TokenType တန်ဖိုးများ (class 8 ဖတ်တဲ့အခါ)

| တန်ဖိုးနာမည် | နံပါတ် | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `TokenPrimary` | 1 | Process ရဲ့ ကိုယ်ပိုင် token |
| `TokenImpersonation` | 2 | Thread က ခဏယူဝတ်ထားတဲ့ token |

## TokenElevationType တန်ဖိုးများ (class 18 ဖတ်တဲ့အခါ)

| တန်ဖိုးနာမည် | နံပါတ် | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `TokenElevationTypeDefault` | 1 | UAC ခွဲမထားဘူး (ပုံမှန် token တစ်ခု) |
| `TokenElevationTypeFull` | 2 | Elevated admin token (အပြည့်) |
| `TokenElevationTypeLimited` | 3 | UAC လျှော့ထားတဲ့ token (admin ဖြစ်ပေမယ့် အခွင့်လျှော့ထား) |
