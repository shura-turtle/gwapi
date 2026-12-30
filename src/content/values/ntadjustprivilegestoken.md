---
title: "NtAdjustPrivilegesToken တန်ဖိုးများ"
api: "NtAdjustPrivilegesToken"
slug_ref: "ntadjustprivilegestoken"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## LUID_AND_ATTRIBUTES.Attributes — privilege အခြေအနေ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `SE_PRIVILEGE_ENABLED_BY_DEFAULT` | `0x00000001` | မူလကတည်းက enable |
| `SE_PRIVILEGE_ENABLED` | `0x00000002` | Enable လုပ်ထား |
| `SE_PRIVILEGE_REMOVED` | `0x00000004` | ဖယ်ထားပြီး |
| `SE_PRIVILEGE_USED_FOR_ACCESS` | `0x80000000` | Access စစ်တုန်း သုံးခဲ့တယ် |

## အသုံးများတဲ့ privilege LUID များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `SeCreateTokenPrivilege` | `2` | Token ဆောက်ခွင့် |
| `SeAssignPrimaryTokenPrivilege` | `3` | Primary token ထည့်ခွင့် |
| `SeLockMemoryPrivilege` | `4` | Memory lock |
| `SeIncreaseQuotaPrivilege` | `5` | Quota တိုး |
| `SeMachineAccountPrivilege` | `6` | Machine account |
| `SeTcbPrivilege` | `7` | TCB — အမြင့်ဆုံး |
| `SeSecurityPrivilege` | `8` | Security log |
| `SeTakeOwnershipPrivilege` | `9` | ပိုင်ရှင် ယူ |
| `SeLoadDriverPrivilege` | `10` | Driver တင် |
| `SeSystemProfilePrivilege` | `11` | System profile |
| `SeSystemtimePrivilege` | `12` | နာရီ ပြောင်း |
| `SeProfileSingleProcessPrivilege` | `13` | Process profile |
| `SeIncreaseBasePriorityPrivilege` | `14` | Priority တိုး |
| `SeCreatePagefilePrivilege` | `15` | Pagefile လုပ် |
| `SeCreatePermanentPrivilege` | `16` | Permanent object |
| `SeBackupPrivilege` | `17` | Backup — ဖိုင်အကုန် ဖတ် |
| `SeRestorePrivilege` | `18` | Restore — ဖိုင်အကုန် ရေး |
| `SeShutdownPrivilege` | `19` | Shutdown |
| `SeDebugPrivilege` | `20` | Debug — process အကုန် ဖွင့် |
| `SeAuditPrivilege` | `21` | Audit |
| `SeSystemEnvironmentPrivilege` | `22` | System environment |
| `SeChangeNotifyPrivilege` | `23` | Change notify (လူတိုင်းရှိ) |
| `SeRemoteShutdownPrivilege` | `24` | Remote shutdown |
| `SeUndockPrivilege` | `25` | Undock |
| `SeSyncAgentPrivilege` | `26` | Sync agent |
| `SeEnableDelegationPrivilege` | `27` | Delegation |
| `SeManageVolumePrivilege` | `28` | Volume စီမံ |
| `SeImpersonatePrivilege` | `29` | Impersonate |
| `SeCreateGlobalPrivilege` | `30` | Global object ဆောက် |
