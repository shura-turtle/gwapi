---
title: "LookupPrivilegeNameW တန်ဖိုးများ"
api: "LookupPrivilegeNameW"
slug_ref: "lookupprivilegenamew"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## LUID struct

```c
typedef struct _LUID {
  DWORD LowPart;   /* အောက်ပိုင်း 32-bit */
  LONG  HighPart;  /* အပေါ်ပိုင်း 32-bit */
} LUID;
```

Privilege တစ်ခုချင်းစီကို 64-bit နံပါတ် (LUID = Locally Unique Identifier) နဲ့ မှတ်ထားတယ်။ ဥပမာ SeDebugPrivilege ရဲ့ LUID က ပုံမှန်အားဖြင့် LowPart=20, HighPart=0 (ဒါပေမယ့် အသေမမှတ်နဲ့ — နာမည်ကနေ LookupPrivilegeValueW နဲ့ ပြောင်းယူရတယ်)။

## အသုံးများတဲ့ Se* privilege နာမည်များ

| Privilege နာမည် | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|
| `SeAssignPrimaryTokenPrivilege` | Process ကို primary token တပ်ခွင့် (CreateProcessAsUserW) |
| `SeAuditPrivilege` | Security audit log ရေးခွင့် |
| `SeBackupPrivilege` | File permission ကျော်ပြီး backup အတွက် ဖတ်ခွင့် |
| `SeChangeNotifyPrivilege` | Folder ပြောင်းလဲမှု သတိပေးချက်ရခွင့် + traverse စစ်ဆေးမှု ကျော်ခွင့်။ User တိုင်းမှာ ပုံမှန်ပါတယ် |
| `SeCreateGlobalPrivilege` | Global namespace မှာ object ဖန်တီးခွင့် |
| `SeCreatePagefilePrivilege` | Pagefile ဖန်တီး/အရွယ်ပြောင်းခွင့် |
| `SeCreatePermanentPrivilege` | Permanent object ဖန်တီးခွင့် (system သုံး) |
| `SeCreateSymbolicLinkPrivilege` | Symbolic link ဖန်တီးခွင့် |
| `SeCreateTokenPrivilege` | Token အသစ် ကိုယ်တိုင် ဖန်တီးခွင့် (အလွန်အန္တရာယ်များ၊ SYSTEM သုံး) |
| `SeDebugPrivilege` | တခြား process တွေကို debug လုပ်ခွင့် — admin က process တိုင်းကို ဖွင့်နိုင်တာ ဒါကြောင့် |
| `SeEnableDelegationPrivilege` | Account ကို delegation အတွက် ယုံကြည်ခွင့် ပေးခွင့် |
| `SeImpersonatePrivilege` | တခြား user အဖြစ် ဟန်ဆောင် run ခွင့် |
| `SeIncreaseBasePriorityPrivilege` | Process priority မြှင့်ခွင့် |
| `SeIncreaseQuotaPrivilege` | Process quota တိုးခွင့် (CreateProcessAsUserW မှာ လိုတယ်) |
| `SeIncreaseWorkingSetPrivilege` | Process working set (RAM သုံးခွင့်) တိုးခွင့် |
| `SeLoadDriverPrivilege` | Kernel driver load/unload လုပ်ခွင့် |
| `SeLockMemoryPrivilege` | Memory page တွေကို RAM ထဲ lock ချခွင့် |
| `SeMachineAccountPrivilege` | စက်ကို domain ထဲ ထည့်ခွင့် |
| `SeManageVolumePrivilege` | Volume စီမံခွင့် (defrag စသည်) |
| `SeProfileSingleProcessPrivilege` | Process တစ်ခုကို profile လုပ်ခွင့် |
| `SeRelabelPrivilege` | Object ရဲ့ integrity level ပြင်ခွင့် |
| `SeRemoteShutdownPrivilege` | Network ကနေ စက်ပိတ်ခွင့် |
| `SeRestorePrivilege` | File permission ကျော်ပြီး restore အတွက် ရေးခွင့် + ပိုင်ရှင်သတ်မှတ်ခွင့် |
| `SeSecurityPrivilege` | Security log ဖတ်/ရှင်းခွင့်, SACL စီမံခွင့် |
| `SeShutdownPrivilege` | ဒီစက်ကို ပိတ်ခွင့် |
| `SeSyncAgentPrivilege` | Directory sync agent အဖြစ် လုပ်ခွင့် (domain controller) |
| `SeSystemEnvironmentPrivilege` | Firmware environment variable ပြင်ခွင့် |
| `SeSystemProfilePrivilege` | System တစ်ခုလုံး profile လုပ်ခွင့် |
| `SeSystemtimePrivilege` | စက်နာရီ ပြောင်းခွင့် |
| `SeTakeOwnershipPrivilege` | File/object ပိုင်ရှင်အဖြစ် ယူခွင့် |
| `SeTcbPrivilege` | OS ရဲ့ အစိတ်အပိုင်းအဖြစ် လုပ်ခွင့် (အမြင့်ဆုံး၊ SYSTEM သုံး) |
| `SeTimeZonePrivilege` | Time zone ပြောင်းခွင့် |
| `SeTrustedCredManAccessPrivilege` | Credential Manager ကို ယုံကြည်ရသူအဖြစ် ဝင်ခွင့် |
| `SeUndockPrivilege` | Laptop ကို dock ကနေ ဖြုတ်ခွင့် |
| `SeUnsolicitedInputPrivilege` | Terminal ကနေ မတောင်းဘဲ input ဖတ်ခွင့် (ခေတ်ဟောင်း) |
| `SeDelegateSessionUserImpersonatePrivilege` | Session user အဖြစ် delegation နဲ့ ဟန်ဆောင်ခွင့် |
