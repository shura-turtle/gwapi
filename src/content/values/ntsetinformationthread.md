---
title: "NtSetInformationThread တန်ဖိုးများ"
api: "NtSetInformationThread"
slug_ref: "ntsetinformationthread"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## ThreadInformationClass — အကုန် (0 ကနေ စတယ်)

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `ThreadBasicInformation` | `0` | TEB address၊ အခြေအနေ စသည် |
| `ThreadTimes` | `1` | အချိန်များ |
| `ThreadPriority` | `2` | Priority သတ်မှတ် |
| `ThreadBasePriority` | `3` | Base priority |
| `ThreadAffinityMask` | `4` | CPU affinity |
| `ThreadImpersonationToken` | `5` | Impersonation token သတ်မှတ် |
| `ThreadDescriptorTableEntry` | `6` | Descriptor table entry |
| `ThreadEnableAlignmentFaultFixup` | `7` | Alignment fixup |
| `ThreadEventPair_Reusable` | `8` | Event pair |
| `ThreadQuerySetWin32StartAddress` | `9` | Start address |
| `ThreadZeroTlsCell` | `10` | TLS cell ရှင်း |
| `ThreadPerformanceCount` | `11` | Performance counter |
| `ThreadAmILastThread` | `12` | နောက်ဆုံး thread လား |
| `ThreadIdealProcessor` | `13` | Ideal processor |
| `ThreadPriorityBoost` | `14` | Priority boost ပိတ်/ဖွင့် |
| `ThreadSetTlsArrayAddress` | `15` | TLS array address |
| `ThreadIsIoPending` | `16` | I/O စောင့်နေလား |
| `ThreadHideFromDebugger` | `17` | Debugger ကနေ ဖျောက် (anti-debug) |
| `ThreadBreakOnTermination` | `18` | ပိတ်ရင် bugcheck |
| `ThreadSwitchLegacyState` | `19` | Legacy state |
| `ThreadIsTerminated` | `20` | ပြီးသွားပြီလား |
| `ThreadLastSystemCall` | `21` | နောက်ဆုံး system call |
| `ThreadIoPriority` | `22` | I/O priority |
| `ThreadCycleTime` | `23` | Cycle time |
| `ThreadPagePriority` | `24` | Page priority |
| `ThreadActualBasePriority` | `25` | တကယ့် base priority |
| `ThreadTebInformation` | `26` | TEB အချက်အလက် |
| `ThreadCSwitchMon` | `27` | Context switch monitor |
| `ThreadCSwitchPmu` | `28` | CSwitch PMU |
| `ThreadWow64Context` | `29` | WOW64 context |
| `ThreadGroupInformation` | `30` | Processor group |
| `ThreadUmsInformation` | `31` | UMS |
| `ThreadCounterProfiling` | `32` | Counter profiling |
| `ThreadIdealProcessorEx` | `33` | Ideal processor Ex |
| `ThreadCpuAccountingInformation` | `34` | CPU accounting |
| `ThreadSuspendCount` | `35` | Suspend အကြိမ်ရေ |
| `ThreadHeterogeneousCpuPolicy` | `36` | Heterogeneous CPU policy |
| `ThreadContainerId` | `37` | Container ID |
| `ThreadNameInformation` | `38` | Thread နာမည် (Win10+) |
| `ThreadSelectedCpuSets` | `39` | CPU set ရွေးထား |
| `ThreadSystemThreadInformation` | `40` | System thread အချက်အလက် |
| `ThreadActualGroupAffinity` | `41` | Group affinity တကယ့်တန်ဖိုး |
| `ThreadDynamicCodePolicy` | `42` | Dynamic code policy |
| `ThreadExplicitCaseSensitivity` | `43` | Case sensitivity |
| `ThreadWorkOnBehalfTicket` | `44` | Work on behalf ticket |
| `ThreadSubsystemInformation` | `45` | Subsystem |
| `ThreadDbgkWerReportActive` | `46` | WER report |
| `ThreadAttachContainer` | `47` | Container attach |
| `ThreadManageWritesToExecutableMemory` | `48` | Executable memory ရေးတာ စီမံ |
| `ThreadPowerThrottlingState` | `49` | Power throttling |
| `ThreadWorkloadClass` | `50` | Workload class |
| `ThreadCreateStateChange` | `51` | State change လုပ် |
| `ThreadApplyStateChange` | `52` | State change အသုံးချ |
