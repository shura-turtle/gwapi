---
title: "SetInformationJobObject တန်ဖိုးများ"
api: "SetInformationJobObject"
slug_ref: "setinformationjobobject"
---

## JOBOBJECTINFOCLASS enum — information class အကုန်

| တန်ဖိုးနာမည် | တန်ဖိုး | သုံးရတဲ့ struct | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|---|
| `JobObjectBasicAccountingInformation` | `1` | `JOBOBJECT_BASIC_ACCOUNTING_INFORMATION` | CPU အချိန်၊ page fault စတဲ့ စာရင်းအင်း (Query ပဲ) |
| `JobObjectBasicLimitInformation` | `2` | `JOBOBJECT_BASIC_LIMIT_INFORMATION` | အခြေခံ ကန့်သတ်ချက်တွေ (Set/Query) |
| `JobObjectBasicProcessIdList` | `3` | `JOBOBJECT_BASIC_PROCESS_ID_LIST` | Job ထဲက process PID စာရင်း (Query ပဲ) |
| `JobObjectBasicUIRestrictions` | `4` | `JOBOBJECT_BASIC_UI_RESTRICTIONS` | UI ကန့်သတ်ချက်တွေ (Set/Query) |
| `JobObjectSecurityLimitInformation` | `5` | `JOBOBJECT_SECURITY_LIMIT_INFORMATION` | Security ကန့်သတ်ချက် — Vista နောက်ပိုင်း မထောက်ပံ့တော့ဘူး |
| `JobObjectEndOfJobTimeInformation` | `6` | `JOBOBJECT_END_OF_JOB_TIME_INFORMATION` | Job အချိန်ကုန်ရင် ဘာလုပ်မလဲ (Set/Query) |
| `JobObjectAssociateCompletionPortInformation` | `7` | `JOBOBJECT_ASSOCIATE_COMPLETION_PORT` | Job ဖြစ်ရပ်တွေ အကြောင်းကြားဖို့ completion port ချိတ်တာ (Set ပဲ) |
| `JobObjectBasicAndIoAccountingInformation` | `8` | `JOBOBJECT_BASIC_AND_IO_ACCOUNTING_INFORMATION` | CPU + I/O စာရင်းအင်း (Query ပဲ) |
| `JobObjectExtendedLimitInformation` | `9` | `JOBOBJECT_EXTENDED_LIMIT_INFORMATION` | Memory ကန့်သတ်ချက်ပါ ပါတဲ့ အပြည့်အစုံ ကန့်သတ်ချက်တွေ (Set/Query) — အသုံးအများဆုံး |
| `JobObjectJobSetInformation` | `10` | `JOBOBJECT_JOBSET_INFORMATION` | Job set အတွက် (အတွင်းသုံး) |
| `JobObjectGroupInformation` | `11` | `USHORT` array | Processor group သတ်မှတ်ချက် (Set/Query) |
| `JobObjectNotificationLimitInformation` | `12` | `JOBOBJECT_NOTIFICATION_LIMIT_INFORMATION` | ကန့်သတ်ချက် ကျော်ရင် အကြောင်းကြားဖို့ အဆင့်တွေ (Set/Query၊ Windows 8+) |
| `JobObjectLimitViolationInformation` | `13` | `JOBOBJECT_LIMIT_VIOLATION_INFORMATION` | ဘယ်ကန့်သတ်ချက် ကျော်သွားလဲ (Query ပဲ၊ Windows 8+) |
| `JobObjectGroupInformationEx` | `14` | `GROUP_AFFINITY` array | Processor group အသေးစိတ် (Set/Query) |
| `JobObjectCpuRateControlInformation` | `15` | `JOBOBJECT_CPU_RATE_CONTROL_INFORMATION` | CPU သုံးစွဲနှုန်း ကန့်သတ်ချက် (Set/Query၊ Windows 8+) |
| `JobObjectCompletionFilter` | `16` | — | အတွင်းသုံး/မထောက်ပံ့ထား |
| `JobObjectCompletionCounter` | `17` | — | အတွင်းသုံး/မထောက်ပံ့ထား |
| `JobObjectFreezeInformation` | `18` | — | အတွင်းသုံး (process freeze လုပ်တာ) |
| `JobObjectExtendedAccountingInformation` | `19` | — | အတွင်းသုံး စာရင်းအင်း |
| `JobObjectWakeInformation` | `20` | — | အတွင်းသုံး |
| `JobObjectBackgroundInformation` | `21` | — | အတွင်းသုံး |
| `JobObjectSchedulingRankBiasInformation` | `22` | — | အတွင်းသုံး |
| `JobObjectTimerVirtualizationInformation` | `23` | — | အတွင်းသုံး |
| `JobObjectCycleTimeNotification` | `24` | — | အတွင်းသုံး |
| `JobObjectClearEvent` | `25` | — | အတွင်းသုံး |
| `JobObjectInterferenceInformation` | `26` | — | အတွင်းသုံး |
| `JobObjectClearPeakJobMemoryUsed` | `27` | — | Peak memory မှတ်တမ်း ရှင်းတာ (အတွင်းသုံး) |
| `JobObjectMemoryUsageInformation` | `28` | `JOBOBJECT_MEMORY_USAGE_INFORMATION` | Job memory သုံးစွဲမှု (Query ပဲ) |
| `JobObjectSharedCommit` | `29` | — | အတွင်းသုံး |
| `JobObjectContainerId` | `30` | — | Container ID (အတွင်းသုံး) |
| `JobObjectIoRateControlInformation` | `31` | `JOBOBJECT_IO_RATE_CONTROL_INFORMATION` | Disk I/O နှုန်း ကန့်သတ်ချက် (SetIoRateControlInformationJobObject နဲ့ သုံးတာ ပုံမှန်) |
| `JobObjectNetRateControlInformation` | `32` | `JOBOBJECT_NET_RATE_CONTROL_INFORMATION` | Network bandwidth ကန့်သတ်ချက် (Set/Query) |
| `JobObjectNotificationLimitInformation2` | `33` | `JOBOBJECT_NOTIFICATION_LIMIT_INFORMATION_2` | အကြောင်းကြား အဆင့်တွေ အဆင့်မြှင့်ထားတဲ့ version (Set/Query) |
| `JobObjectLimitViolationInformation2` | `34` | `JOBOBJECT_LIMIT_VIOLATION_INFORMATION_2` | ကန့်သတ်ချက် ကျော်မှု အသေးစိတ် (Query ပဲ) |

16 နောက်ပိုင်း အများစုက Windows အတွင်းပိုင်း (silo/container) အတွက်ပဲ —
ပုံမှန် program တွေက 2, 4, 6, 7, 9, 12, 15, 32 လောက်ပဲ သုံးတယ်။

## JOB_OBJECT_LIMIT_* — LimitFlags တန်ဖိုးအကုန်

`JOBOBJECT_BASIC_LIMIT_INFORMATION.LimitFlags` (extended struct ထဲမှာလည်း
`BasicLimitInformation.LimitFlags`) ထဲ `|` နဲ့ တွဲထည့်ရတဲ့ flag တွေ။
Flag ထည့်မှ သက်ဆိုင်ရာ field က အသက်ဝင်တယ်။

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `JOB_OBJECT_LIMIT_WORKINGSET` | `0x00000001` | Process တိုင်းရဲ့ working set အနည်းဆုံး/အများဆုံး အရွယ်အစား သတ်မှတ်တာ (Minimum/MaximumWorkingSetSize) |
| `JOB_OBJECT_LIMIT_PROCESS_TIME` | `0x00000002` | Process တစ်ခုချင်းစီရဲ့ user-mode CPU အချိန် ကန့်သတ်ချက် (PerProcessUserTimeLimit၊ 100ns ယူနစ်)။ ကျော်ရင် process ပိတ်ခံရတယ် |
| `JOB_OBJECT_LIMIT_JOB_TIME` | `0x00000004` | Job တစ်ခုလုံးရဲ့ user-mode CPU အချိန် ကန့်သတ်ချက် (PerJobUserTimeLimit)။ PRESERVE_JOB_TIME နဲ့ တွဲသုံးလို့ မရဘူး |
| `JOB_OBJECT_LIMIT_ACTIVE_PROCESS` | `0x00000008` | Job ထဲမှာ တစ်ပြိုင်နက် ရှိနိုင်တဲ့ process အများဆုံး အရေအတွက် (ActiveProcessLimit) |
| `JOB_OBJECT_LIMIT_AFFINITY` | `0x00000010` | Process အကုန် CPU affinity အတူတူ သုံးစေတာ (Affinity mask) |
| `JOB_OBJECT_LIMIT_PRIORITY_CLASS` | `0x00000020` | Process အကုန် priority class အတူတူ (PriorityClass) |
| `JOB_OBJECT_LIMIT_PRESERVE_JOB_TIME` | `0x00000040` | အရင်သတ်မှတ်ထားတဲ့ job အချိန်ကန့်သတ်ချက်ကို ထိန်းထားတာ။ JOB_TIME နဲ့ တွဲသုံးလို့ မရဘူး |
| `JOB_OBJECT_LIMIT_SCHEDULING_CLASS` | `0x00000080` | Scheduling class အတူတူ (SchedulingClass၊ 0–9) |
| `JOB_OBJECT_LIMIT_PROCESS_MEMORY` | `0x00000100` | Process တစ်ခုချင်းစီရဲ့ commit memory ကန့်သတ်ချက် (extended struct ရဲ့ ProcessMemoryLimit) |
| `JOB_OBJECT_LIMIT_JOB_MEMORY` | `0x00000200` | Job တစ်ခုလုံး ပေါင်း commit memory ကန့်သတ်ချက် (extended struct ရဲ့ JobMemoryLimit)။ Notification မှာတော့ JOB_MEMORY_HIGH လို့လည်း ခေါ်တယ် |
| `JOB_OBJECT_LIMIT_DIE_ON_UNHANDLED_EXCEPTION` | `0x00000400` | Exception ဖြစ်ရင် error dialog မပြဘဲ process ကို တန်းပိတ်စေတာ (extended struct လိုတယ်) |
| `JOB_OBJECT_LIMIT_BREAKAWAY_OK` | `0x00000800` | CREATE_BREAKAWAY_FROM_JOB နဲ့ မွေးတဲ့ child က job အပြင် ထွက်ခွင့်ရတာ (extended struct လိုတယ်) |
| `JOB_OBJECT_LIMIT_SILENT_BREAKAWAY_OK` | `0x00001000` | Child process အကုန် job အပြင် အလိုအလျောက် ထွက်ခွင့်ရတာ (extended struct လိုတယ်) |
| `JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE` | `0x00002000` | Job handle နောက်ဆုံး တစ်ခုပိတ်လိုက်ရင် အထဲက process အကုန် ပိတ်သွားတာ (extended struct လိုတယ်) — အသုံးအများဆုံး flag |
| `JOB_OBJECT_LIMIT_SUBSET_AFFINITY` | `0x00004000` | Affinity ရဲ့ အစိတ်အပိုင်းခွဲသုံးခွင့် (Windows 7+)။ AFFINITY နဲ့ တွဲထည့်ရတယ် |
| `JOB_OBJECT_LIMIT_JOB_MEMORY_LOW` | `0x00008000` | Job memory ဒီအဆင့်အောက် ကျရင် အကြောင်းကြားတာ (notification limit အတွက်) |
| `JOB_OBJECT_LIMIT_JOB_READ_BYTES` | `0x00010000` | I/O ဖတ်တဲ့ byte စုစုပေါင်း အကြောင်းကြား အဆင့် (notification limit အတွက်) |
| `JOB_OBJECT_LIMIT_JOB_WRITE_BYTES` | `0x00020000` | I/O ရေးတဲ့ byte စုစုပေါင်း အကြောင်းကြား အဆင့် (notification limit အတွက်) |
| `JOB_OBJECT_LIMIT_RATE_CONTROL` | `0x00040000` | CPU rate ကန့်သတ်ချက် ကျော်ရင် အကြောင်းကြားတာ။ `JOB_OBJECT_LIMIT_CPU_RATE_CONTROL` လို့လည်း ခေါ်တယ် (notification limit အတွက်) |
| `JOB_OBJECT_LIMIT_IO_RATE_CONTROL` | `0x00080000` | Disk I/O rate ကန့်သတ်ချက် ကျော်ရင် အကြောင်းကြားတာ (notification limit 2 အတွက်) |
| `JOB_OBJECT_LIMIT_NET_RATE_CONTROL` | `0x00100000` | Network rate ကန့်သတ်ချက် ကျော်ရင် အကြောင်းကြားတာ (notification limit 2 အတွက်) |

အောက်ဆုံး 6 ခု (0x8000 ကနေ) က basic/extended limit struct အတွက် မဟုတ်ဘူး —
notification limit struct (`JobObjectNotificationLimitInformation` /
`...Information2`) ရဲ့ LimitFlags အတွက်။

## JOB_OBJECT_UILIMIT_* — UI ကန့်သတ်ချက် flag များ

`JobObjectBasicUIRestrictions` class ရဲ့ `UIRestrictionsClass` field အတွက်။

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `JOB_OBJECT_UILIMIT_NONE` | `0x00000000` | ကန့်သတ်ချက် မရှိ |
| `JOB_OBJECT_UILIMIT_HANDLES` | `0x00000001` | တခြား process ရဲ့ USER handle တွေ သုံးခွင့် ပိတ်တာ |
| `JOB_OBJECT_UILIMIT_READCLIPBOARD` | `0x00000002` | Clipboard ဖတ်ခွင့် ပိတ်တာ |
| `JOB_OBJECT_UILIMIT_WRITECLIPBOARD` | `0x00000004` | Clipboard ရေးခွင့် ပိတ်တာ |
| `JOB_OBJECT_UILIMIT_SYSTEMPARAMETERS` | `0x00000008` | System parameter တွေ ပြောင်းခွင့် ပိတ်တာ |
| `JOB_OBJECT_UILIMIT_DISPLAYSETTINGS` | `0x00000010` | Display setting ပြောင်းခွင့် ပိတ်တာ |
| `JOB_OBJECT_UILIMIT_GLOBALATOMS` | `0x00000020` | Global atom table သုံးခွင့် ပိတ်တာ |
| `JOB_OBJECT_UILIMIT_DESKTOP` | `0x00000040` | Desktop ပြောင်းခွင့်/ဖန်တီးခွင့် ပိတ်တာ |
| `JOB_OBJECT_UILIMIT_EXITWINDOWS` | `0x00000080` | ExitWindows (log off/shutdown) ခေါ်ခွင့် ပိတ်တာ |
| `JOB_OBJECT_UILIMIT_ALL` | `0x000000FF` | အပေါ်က အကုန် |

## EndOfJobTimeAction တန်ဖိုးများ

`JobObjectEndOfJobTimeInformation` class အတွက် — job အချိန်ကုန်ရင် ဘာလုပ်မလဲ။

| တန်ဖိုးနာမည် | တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `JOB_OBJECT_TERMINATE_AT_END_OF_JOB` | `0` | Process အကုန် ပိတ်ပစ်တာ (default) |
| `JOB_OBJECT_POST_AT_END_OF_JOB` | `1` | Completion port ကို အကြောင်းကြားရုံပဲ၊ process တွေ ဆက် run နေတယ် |
