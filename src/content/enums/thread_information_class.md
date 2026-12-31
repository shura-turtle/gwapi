---
name: THREAD_INFORMATION_CLASS
header: winternl.h (NT native)
summary: >-
  NtQueryInformationThread/NtSetInformationThread မှာ ဘာမေးလဲ ရွေးတဲ့ enum (THREADINFOCLASS)။
related: [NtQueryInformationThread, NtSetInformationThread]
last_updated: "2026-12-31"
---

Thread ရဲ့ start address၊ TEB address၊ hide-from-debugger စတာ မေးဖို့/သတ်မှတ်ဖို့ သုံးတယ်။

## Values (တန်ဖိုးများ)

| Value | Name | Meaning |
|---|---|---|
| `0` | `ThreadBasicInformation` | Exit status, TEB address, ClientId, priority |
| `1` | `ThreadTimes` | Create/exit/kernel/user အချိန် |
| `2` | `ThreadPriority` | Priority |
| `3` | `ThreadBasePriority` | Base priority |
| `4` | `ThreadAffinityMask` | CPU affinity mask |
| `5` | `ThreadImpersonationToken` | Impersonation token |
| `6` | `ThreadDescriptorTableEntry` | Descriptor table entry |
| `7` | `ThreadEnableAlignmentFaultFixup` | Alignment fault fixup |
| `8` | `ThreadEventPair` | Event pair |
| `9` | `ThreadQuerySetWin32StartAddress` | Win32 start address |
| `10` | `ThreadZeroTlsCell` | TLS cell သုည |
| `11` | `ThreadPerformanceCount` | Performance count |
| `12` | `ThreadAmILastThread` | နောက်ဆုံး thread လား |
| `13` | `ThreadIdealProcessor` | Ideal processor |
| `14` | `ThreadPriorityBoost` | Priority boost |
| `15` | `ThreadSetTlsArrayAddress` | TLS array address |
| `16` | `ThreadIsIoPending` | I/O pending ရှိလား |
| `17` | `ThreadHideFromDebugger` | Debugger ကနေ ဖျောက် (set) |
| `18` | `ThreadBreakOnTermination` | ရပ်ရင် bugcheck |
| `19` | `ThreadSwitchLegacyState` | Legacy state ပြောင်း |
| `20` | `ThreadIsTerminated` | ရပ်ပြီးပြီလား |
| `21` | `ThreadLastSystemCall` | နောက်ဆုံး system call |
| `22` | `ThreadIoPriority` | I/O priority |
| `23` | `ThreadCycleTime` | CPU cycle အချိန် |
| `24` | `ThreadPagePriority` | Page priority |
| `25` | `ThreadActualBasePriority` | တကယ့် base priority |
| `26` | `ThreadTebInformation` | TEB အချက်အလက် |
| `27` | `ThreadCSwitchMon` | Context switch monitor |
| `28` | `ThreadCSwitchPmu` | Context switch PMU |
| `29` | `ThreadWow64Context` | WOW64 context |
| `30` | `ThreadGroupInformation` | Processor group |
| `31` | `ThreadUmsInformation` | UMS အချက်အလက် |
| `32` | `ThreadCounterProfiling` | Counter profiling |
| `33` | `ThreadIdealProcessorEx` | Ideal processor (Ex) |
| `34` | `ThreadCpuAccountingInformation` | CPU accounting |
| `35` | `ThreadSuspendCount` | Suspend အကြိမ်ရေ |
| `36` | `ThreadHeterogeneousCpuPolicy` | Heterogeneous CPU policy |
| `37` | `ThreadContainerId` | Container ID |
| `38` | `ThreadNameInformation` | Thread နာမည် (SetThreadDescription) |
| `39` | `ThreadSelectedCpuSets` | Selected CPU sets |
| `40` | `ThreadSystemThreadInformation` | System thread လား |
| `41` | `ThreadActualGroupAffinity` | တကယ့် group affinity |
| `42` | `ThreadDynamicCodePolicyInfo` | Dynamic code policy |
| `43` | `ThreadExplicitCaseSensitivity` | Case sensitivity |
| `44` | `ThreadWorkOnBehalfTicket` | Work-on-behalf ticket |
| `45` | `ThreadSubsystemInformation` | Subsystem အမျိုးအစား |
| `46` | `ThreadDbgkWerReportActive` | WER report active |
| `47` | `ThreadAttachContainer` | Container ကပ် |
| `48` | `ThreadManageWritesToExecutableMemory` | Executable memory write စီမံမှု |
| `49` | `ThreadPowerThrottlingState` | Power throttling |
| `50` | `ThreadWorkloadClass` | Workload class |
| `51` | `ThreadCreateStateChange` | State change ဆောက် |
| `52` | `ThreadApplyStateChange` | State change သုံး |
| `53` | `ThreadStrongerBadHandleChecks` | Bad handle စစ်မှု တင်းကျပ် |
| `54` | `ThreadEffectiveIoPriority` | တကယ့် I/O priority |
| `55` | `ThreadEffectivePagePriority` | တကယ့် page priority |
| `56` | `MaxThreadInfoClass` | အဆုံးမှတ် |

## Pitfalls (သတိထားစရာ)

- ThreadHideFromDebugger က anti-debug technique — EDR/debugger ဘက်က သိထားသင့်တယ် (defensive)။
- ThreadQuerySetWin32StartAddress က thread ဘယ် function ကနေ စခဲ့လဲ ပြောတယ် — injection စစ်ဖို့ အသုံးဝင်တယ်။
