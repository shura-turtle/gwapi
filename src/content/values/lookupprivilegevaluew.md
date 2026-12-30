---
title: "LookupPrivilegeValueW တန်ဖိုးများ"
api: "LookupPrivilegeValueW"
slug_ref: "lookupprivilegevaluew"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## Privilege နာမည်များ — lpName မှာ ပေးရတဲ့ စာသား အဓိကများ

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
