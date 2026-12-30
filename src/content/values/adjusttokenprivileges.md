---
title: "AdjustTokenPrivileges တန်ဖိုးများ"
api: "AdjustTokenPrivileges"
slug_ref: "adjusttokenprivileges"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## TOKEN_PRIVILEGES ထဲက Attributes — SE_PRIVILEGE_* အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `0` | `0x00000000` | Privilege ပိတ်ထား (disable) |
| `SE_PRIVILEGE_ENABLED_BY_DEFAULT` | `0x00000001` | ပုံမှန်အားဖြင့် ဖွင့်ထားတယ် |
| `SE_PRIVILEGE_ENABLED` | `0x00000002` | ဖွင့်ထား (enable) — အသုံးအများဆုံး |
| `SE_PRIVILEGE_REMOVED` | `0x00000004` | Token ကနေ အပြီးဖြုတ်ပစ် (ပြန်ထည့်လို့မရ) |
| `SE_PRIVILEGE_USED_FOR_ACCESS` | `0x80000000` | Access စစ်ဆေးမှုမှာ သုံးခဲ့တယ် (အဖြေမှာပဲ ပါတယ်) |

Privilege က token ထဲမှာ ရှိမှ ဖွင့်လို့ရတယ်။ မရှိတာကို ဖွင့်ခိုင်းရင် API က အောင်မြင်သလိုပြပြီး `GetLastError()` က `ERROR_NOT_ALL_ASSIGNED` (1300) ဖြစ်နေတတ်တယ် — အဲဒါကို စစ်ရမယ်။

## Privilege နာမည်များ — LookupPrivilegeValueW မှာ ပေးရတဲ့ စာသား

| တန်ဖိုးနာမည် | စာသား တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `SE_DEBUG_NAME` | `"SeDebugPrivilege"` | တခြား process အကုန်လုံးကို ဖွင့်ခွင့် (debugger/admin) |
| `SE_BACKUP_NAME` | `"SeBackupPrivilege"` | ခွင့်ပြုချက်ကျော်ပြီး ဖိုင်ဖတ်ခွင့် (backup) |
| `SE_RESTORE_NAME` | `"SeRestorePrivilege"` | ခွင့်ပြုချက်ကျော်ပြီး ဖိုင်ရေးခွင့် (restore) |
| `SE_TAKE_OWNERSHIP_NAME` | `"SeTakeOwnershipPrivilege"` | Object ပိုင်ရှင် အတင်းယူခွင့် |
| `SE_LOAD_DRIVER_NAME` | `"SeLoadDriverPrivilege"` | Kernel driver load ခွင့် |
| `SE_SHUTDOWN_NAME` | `"SeShutdownPrivilege"` | စက်ပိတ်ခွင့် |
| `SE_SYSTEMTIME_NAME` | `"SeSystemtimePrivilege"` | System အချိန် ပြင်ခွင့် |
| `SE_INC_BASE_PRIORITY_NAME` | `"SeIncreaseBasePriorityPrivilege"` | Priority အမြင့်ဆုံး တင်ခွင့် |
| `SE_INCREASE_QUOTA_NAME` | `"SeIncreaseQuotaPrivilege"` | Quota တိုးခွင့် |
| `SE_ASSIGNPRIMARYTOKEN_NAME` | `"SeAssignPrimaryTokenPrivilege"` | Primary token တပ်ခွင့် |
| `SE_TCB_NAME` | `"SeTcbPrivilege"` | Operating system ရဲ့ အစိတ်အပိုင်းအဖြစ် လုပ်ခွင့် |
| `SE_SECURITY_NAME` | `"SeSecurityPrivilege"` | Audit log စီမံခွင့် |
| `SE_IMPERSONATE_NAME` | `"SeImpersonatePrivilege"` | Client ကို impersonate ခွင့် |
| `SE_CREATE_GLOBAL_NAME` | `"SeCreateGlobalPrivilege"` | Global namespace မှာ object လုပ်ခွင့် |
| `SE_LOCK_MEMORY_NAME` | `"SeLockMemoryPrivilege"` | Physical memory lock ချခွင့် (large page) |
| `SE_PROF_SINGLE_PROCESS_NAME` | `"SeProfileSingleProcessPrivilege"` | Process တစ်ခုကို profile လုပ်ခွင့် |
| `SE_SYSTEM_PROFILE_NAME` | `"SeSystemProfilePrivilege"` | System တစ်ခုလုံး profile လုပ်ခွင့် |
| `SE_REMOTE_SHUTDOWN_NAME` | `"SeRemoteShutdownPrivilege"` | တခြားစက်ကနေ ပိတ်ခွင့် |
| `SE_UNDOCK_NAME` | `"SeUndockPrivilege"` | Laptop ကို dock က ဖြုတ်ခွင့် |
| `SE_MANAGE_VOLUME_NAME` | `"SeManageVolumePrivilege"` | Volume စီမံခွင့် |
| `SE_AUDIT_NAME` | `"SeAuditPrivilege"` | Audit မှတ်တမ်း ထုတ်ခွင့် |
| `SE_CREATE_TOKEN_NAME` | `"SeCreateTokenPrivilege"` | Token အသစ် ဖန်တီးခွင့် |
| `SE_ENABLE_DELEGATION_NAME` | `"SeEnableDelegationPrivilege"` | Delegation ဖွင့်ခွင့် |
| `SE_CHANGE_NOTIFY_NAME` | `"SeChangeNotifyPrivilege"` | Folder ပြောင်းလဲမှု အသိပေးတာ ကျော်ခွင့် (user တိုင်းမှာ ရှိတယ်) |

## TokenHandle ဖွင့်တုန်းက လိုတဲ့ access — TOKEN_*

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `TOKEN_ASSIGN_PRIMARY` | `0x0001` | Process အတွက် primary token အဖြစ် တပ်ခွင့် |
| `TOKEN_DUPLICATE` | `0x0002` | Token ပွားခွင့် |
| `TOKEN_IMPERSONATE` | `0x0004` | Impersonate လုပ်ခွင့် |
| `TOKEN_QUERY` | `0x0008` | Token အချက်အလက် မေးခွင့် |
| `TOKEN_QUERY_SOURCE` | `0x0010` | Token source မေးခွင့် |
| `TOKEN_ADJUST_PRIVILEGES` | `0x0020` | Privilege ဖွင့်/ပိတ်ခွင့် |
| `TOKEN_ADJUST_GROUPS` | `0x0040` | Group တွေ ပြင်ခွင့် |
| `TOKEN_ADJUST_DEFAULT` | `0x0080` | Default owner/DACL ပြင်ခွင့် |
| `TOKEN_ADJUST_SESSIONID` | `0x0100` | Session ID ပြင်ခွင့် |
| `TOKEN_ALL_ACCESS` | `0xF01FF` | လုပ်ခွင့် အကုန် |
| `TOKEN_READ` | `0x20008` | READ_CONTROL \| TOKEN_QUERY |
| `TOKEN_WRITE` | `0x200E0` | READ_CONTROL \| ADJUST_PRIVILEGES \| ADJUST_GROUPS \| ADJUST_DEFAULT |
| `TOKEN_EXECUTE` | `0x20000` | READ_CONTROL ပဲ |
