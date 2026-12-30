---
title: "NtSetInformationThread values"
api: "NtSetInformationThread"
slug_ref: "ntsetinformationthread"
---

All the values used on this page are collected here — no need to look anywhere else.

## ThreadInformationClass — all of them (starting from 0)

| Name | Hex | Meaning |
|---|---|---|
| `ThreadBasicInformation` | `0` | TEB address, state, etc. |
| `ThreadTimes` | `1` | Times |
| `ThreadPriority` | `2` | Set priority |
| `ThreadBasePriority` | `3` | Base priority |
| `ThreadAffinityMask` | `4` | CPU affinity |
| `ThreadImpersonationToken` | `5` | Set the impersonation token |
| `ThreadDescriptorTableEntry` | `6` | Descriptor table entry |
| `ThreadEnableAlignmentFaultFixup` | `7` | Alignment fixup |
| `ThreadEventPair_Reusable` | `8` | Event pair |
| `ThreadQuerySetWin32StartAddress` | `9` | Start address |
| `ThreadZeroTlsCell` | `10` | Clear a TLS cell |
| `ThreadPerformanceCount` | `11` | Performance counter |
| `ThreadAmILastThread` | `12` | Whether it is the last thread |
| `ThreadIdealProcessor` | `13` | Ideal processor |
| `ThreadPriorityBoost` | `14` | Disable/enable priority boost |
| `ThreadSetTlsArrayAddress` | `15` | TLS array address |
| `ThreadIsIoPending` | `16` | Whether I/O is pending |
| `ThreadHideFromDebugger` | `17` | Hide from the debugger (anti-debug) |
| `ThreadBreakOnTermination` | `18` | Bugcheck on termination |
| `ThreadSwitchLegacyState` | `19` | Legacy state |
| `ThreadIsTerminated` | `20` | Whether it has terminated |
| `ThreadLastSystemCall` | `21` | Last system call |
| `ThreadIoPriority` | `22` | I/O priority |
| `ThreadCycleTime` | `23` | Cycle time |
| `ThreadPagePriority` | `24` | Page priority |
| `ThreadActualBasePriority` | `25` | Actual base priority |
| `ThreadTebInformation` | `26` | TEB information |
| `ThreadCSwitchMon` | `27` | Context switch monitor |
| `ThreadCSwitchPmu` | `28` | CSwitch PMU |
| `ThreadWow64Context` | `29` | WOW64 context |
| `ThreadGroupInformation` | `30` | Processor group |
| `ThreadUmsInformation` | `31` | UMS |
| `ThreadCounterProfiling` | `32` | Counter profiling |
| `ThreadIdealProcessorEx` | `33` | Ideal processor Ex |
| `ThreadCpuAccountingInformation` | `34` | CPU accounting |
| `ThreadSuspendCount` | `35` | Suspend count |
| `ThreadHeterogeneousCpuPolicy` | `36` | Heterogeneous CPU policy |
| `ThreadContainerId` | `37` | Container ID |
| `ThreadNameInformation` | `38` | Thread name (Win10+) |
| `ThreadSelectedCpuSets` | `39` | Selected CPU sets |
| `ThreadSystemThreadInformation` | `40` | System thread information |
| `ThreadActualGroupAffinity` | `41` | Actual group affinity value |
| `ThreadDynamicCodePolicy` | `42` | Dynamic code policy |
| `ThreadExplicitCaseSensitivity` | `43` | Case sensitivity |
| `ThreadWorkOnBehalfTicket` | `44` | Work on behalf ticket |
| `ThreadSubsystemInformation` | `45` | Subsystem |
| `ThreadDbgkWerReportActive` | `46` | WER report |
| `ThreadAttachContainer` | `47` | Container attach |
| `ThreadManageWritesToExecutableMemory` | `48` | Manage writes to executable memory |
| `ThreadPowerThrottlingState` | `49` | Power throttling |
| `ThreadWorkloadClass` | `50` | Workload class |
| `ThreadCreateStateChange` | `51` | Create a state change |
| `ThreadApplyStateChange` | `52` | Apply a state change |
