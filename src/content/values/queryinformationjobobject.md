---
title: "QueryInformationJobObject တန်ဖိုးများ"
api: "QueryInformationJobObject"
slug_ref: "queryinformationjobobject"
---

## JOBOBJECTINFOCLASS enum — information class အကုန်

| တန်ဖိုးနာမည် | တန်ဖိုး | သုံးရတဲ့ struct | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|---|
| `JobObjectBasicAccountingInformation` | `1` | `JOBOBJECT_BASIC_ACCOUNTING_INFORMATION` | CPU အချိန်၊ page fault၊ process အရေအတွက် စာရင်းအင်း (Query ပဲ) |
| `JobObjectBasicLimitInformation` | `2` | `JOBOBJECT_BASIC_LIMIT_INFORMATION` | အခြေခံ ကန့်သတ်ချက်တွေ (Set/Query) |
| `JobObjectBasicProcessIdList` | `3` | `JOBOBJECT_BASIC_PROCESS_ID_LIST` | Job ထဲက process PID စာရင်း (Query ပဲ) |
| `JobObjectBasicUIRestrictions` | `4` | `JOBOBJECT_BASIC_UI_RESTRICTIONS` | UI ကန့်သတ်ချက်တွေ (Set/Query) |
| `JobObjectSecurityLimitInformation` | `5` | `JOBOBJECT_SECURITY_LIMIT_INFORMATION` | Security ကန့်သတ်ချက် — Vista နောက်ပိုင်း မထောက်ပံ့တော့ဘူး |
| `JobObjectEndOfJobTimeInformation` | `6` | `JOBOBJECT_END_OF_JOB_TIME_INFORMATION` | Job အချိန်ကုန်ရင် ဘာလုပ်မလဲ (Set/Query) |
| `JobObjectAssociateCompletionPortInformation` | `7` | `JOBOBJECT_ASSOCIATE_COMPLETION_PORT` | Completion port ချိတ်တာ (Set ပဲ — Query မရဘူး) |
| `JobObjectBasicAndIoAccountingInformation` | `8` | `JOBOBJECT_BASIC_AND_IO_ACCOUNTING_INFORMATION` | CPU + I/O စာရင်းအင်း (Query ပဲ) |
| `JobObjectExtendedLimitInformation` | `9` | `JOBOBJECT_EXTENDED_LIMIT_INFORMATION` | Memory ကန့်သတ်ချက်ပါ ပါတဲ့ အပြည့်အစုံ ကန့်သတ်ချက်တွေ (Set/Query) |
| `JobObjectJobSetInformation` | `10` | `JOBOBJECT_JOBSET_INFORMATION` | Job set အတွက် (အတွင်းသုံး) |
| `JobObjectGroupInformation` | `11` | `USHORT` array | Processor group သတ်မှတ်ချက် (Set/Query) |
| `JobObjectNotificationLimitInformation` | `12` | `JOBOBJECT_NOTIFICATION_LIMIT_INFORMATION` | အကြောင်းကြား အဆင့်တွေ (Set/Query၊ Windows 8+) |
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
| `JobObjectMemoryUsageInformation` | `28` | `JOBOBJECT_MEMORY_USAGE_INFORMATION` | Job memory သုံးစွဲမှု — လက်ရှိနဲ့ peak (Query ပဲ) |
| `JobObjectSharedCommit` | `29` | — | အတွင်းသုံး |
| `JobObjectContainerId` | `30` | — | Container ID (အတွင်းသုံး) |
| `JobObjectIoRateControlInformation` | `31` | `JOBOBJECT_IO_RATE_CONTROL_INFORMATION` | Disk I/O နှုန်း ကန့်သတ်ချက် (QueryIoRateControlInformationJobObject နဲ့ သုံးတာ ပုံမှန်) |
| `JobObjectNetRateControlInformation` | `32` | `JOBOBJECT_NET_RATE_CONTROL_INFORMATION` | Network bandwidth ကန့်သတ်ချက် (Set/Query) |
| `JobObjectNotificationLimitInformation2` | `33` | `JOBOBJECT_NOTIFICATION_LIMIT_INFORMATION_2` | အကြောင်းကြား အဆင့်တွေ အဆင့်မြှင့်ထားတဲ့ version (Set/Query) |
| `JobObjectLimitViolationInformation2` | `34` | `JOBOBJECT_LIMIT_VIOLATION_INFORMATION_2` | ကန့်သတ်ချက် ကျော်မှု အသေးစိတ် (Query ပဲ) |

## JOBOBJECT_BASIC_ACCOUNTING_INFORMATION field များ (class 1)

အသုံးအများဆုံး query — job တစ်ခုလုံးရဲ့ စာရင်းအင်း။

| Field | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|
| TotalUserTime | Job ထဲက process အကုန် သုံးခဲ့တဲ့ user-mode CPU အချိန် စုစုပေါင်း (100ns ယူနစ်) |
| TotalKernelTime | Kernel-mode CPU အချိန် စုစုပေါင်း (100ns ယူနစ်) |
| ThisPeriodTotalUserTime | လက်ရှိ အချိန်ကန့်သတ်ချက် ကာလအတွင်း user CPU အချိန် |
| ThisPeriodTotalKernelTime | လက်ရှိ ကာလအတွင်း kernel CPU အချိန် |
| TotalPageFaultCount | Page fault အကြိမ် စုစုပေါင်း |
| TotalProcesses | Job ထဲ ဝင်ခဲ့ဖူးတဲ့ process စုစုပေါင်း အရေအတွက် |
| ActiveProcesses | အခု job ထဲမှာ ရှိနေတဲ့ process အရေအတွက် |
| TotalTerminatedProcesses | ကန့်သတ်ချက်ကြောင့် ပိတ်ခံရတဲ့ process အရေအတွက် |

## JOBOBJECT_BASIC_PROCESS_ID_LIST field များ (class 3)

| Field | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|
| NumberOfAssignedProcesses | Job ထဲ ထည့်ထားတဲ့ process စုစုပေါင်း အရေအတွက် |
| NumberOfProcessIdsInList | အောက်က စာရင်းထဲ တကယ် ပါလာတဲ့ PID အရေအတွက် (buffer သေးရင် ဒါက assigned ထက် နည်းနေမယ်) |
| ProcessIdList[] | PID တွေ အစီအရီ ပါတဲ့ array (ULONG_PTR တွေ) |
