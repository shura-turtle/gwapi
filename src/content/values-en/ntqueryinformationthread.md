---
title: "NtQueryInformationThread values"
api: "NtQueryInformationThread"
slug_ref: "ntqueryinformationthread"
---

All the values used on this page are collected here — no need to look elsewhere.

## ThreadInformationClass — all classes

| Name | Hex | Meaning |
|---|---|---|
| `ThreadBasicInformation` | `0x0 (0)` | TEB address, state, etc. |
| `ThreadTimes` | `0x1 (1)` | Times |
| `ThreadPriority` | `0x2 (2)` | Priority |
| `ThreadBasePriority` | `0x3 (3)` | Base priority |
| `ThreadAffinityMask` | `0x4 (4)` | CPU affinity |
| `ThreadImpersonationToken` | `0x5 (5)` | Impersonation token |
| `ThreadDescriptorTableEntry` | `0x6 (6)` | Descriptor table entry |
| `ThreadEnableAlignmentFaultFixup` | `0x7 (7)` | Alignment fixup |
| `ThreadEventPair_Reusable` | `0x8 (8)` | Event pair |
| `ThreadQuerySetWin32StartAddress` | `0x9 (9)` | Start address (Win32) |
| `ThreadZeroTlsCell` | `0xA (10)` | Clear a TLS cell |
| `ThreadPerformanceCount` | `0xB (11)` | Performance counter |
| `ThreadAmILastThread` | `0xC (12)` | Whether it is the last thread |
| `ThreadIdealProcessor` | `0xD (13)` | Ideal processor |
| `ThreadPriorityBoost` | `0xE (14)` | Priority boost |
| `ThreadSetTlsArrayAddress` | `0xF (15)` | TLS array address |
| `ThreadIsIoPending` | `0x10 (16)` | Whether it is waiting on I/O |
| `ThreadHideFromDebugger` | `0x11 (17)` | Hide from the debugger (anti-debug) |
| `ThreadBreakOnTermination` | `0x12 (18)` | Bugcheck on close |
| `ThreadSwitchLegacyState` | `0x13 (19)` | Legacy state |
| `ThreadIsTerminated` | `0x14 (20)` | Whether it has terminated |
| `ThreadLastSystemCall` | `0x15 (21)` | Last system call |
| `ThreadIoPriority` | `0x16 (22)` | I/O priority |
| `ThreadCycleTime` | `0x17 (23)` | Cycle time |
| `ThreadPagePriority` | `0x18 (24)` | Page priority |
| `ThreadActualBasePriority` | `0x19 (25)` | Actual base priority |
| `ThreadTebInformation` | `0x1A (26)` | TEB information |
| `ThreadCSwitchMon` | `0x1B (27)` | Context switch monitor |
| `ThreadCSwitchPmu` | `0x1C (28)` | CSwitch PMU |
| `ThreadWow64Context` | `0x1D (29)` | WOW64 context |
| `ThreadGroupInformation` | `0x1E (30)` | Group |
| `ThreadUmsInformation` | `0x1F (31)` | UMS |
| `ThreadCounterProfiling` | `0x20 (32)` | Counter profiling |
| `ThreadIdealProcessorEx` | `0x21 (33)` | Ideal processor Ex |
| `ThreadCpuAccountingInformation` | `0x22 (34)` | CPU accounting |
| `ThreadSuspendCount` | `0x23 (35)` | Suspend count |
| `ThreadHeterogeneousCpuPolicy` | `0x24 (36)` | Heterogeneous CPU policy |
| `ThreadContainerId` | `0x25 (37)` | Container ID |
| `ThreadNameInformation` | `0x26 (38)` | Thread name |
| `ThreadSelectedCpuSets` | `0x27 (39)` | CPU set |
| `ThreadSystemThreadInformation` | `0x28 (40)` | System thread |
| `ThreadActualGroupAffinity` | `0x29 (41)` | Group affinity |
| `ThreadDynamicCodePolicy` | `0x2A (42)` | Dynamic code policy |
| `ThreadExplicitCaseSensitivity` | `0x2B (43)` | Case sensitivity |
| `ThreadWorkOnBehalfTicket` | `0x2C (44)` | Work on behalf |
| `ThreadSubsystemInformation` | `0x2D (45)` | Subsystem |
| `ThreadDbgkWerReportActive` | `0x2E (46)` | WER report |
| `ThreadAttachContainer` | `0x2F (47)` | Container attach |
| `ThreadManageWritesToExecutableMemory` | `0x30 (48)` | Manage executable memory writes |
| `ThreadPowerThrottlingState` | `0x31 (49)` | Power throttling |
| `ThreadWorkloadClass` | `0x32 (50)` | Workload class |
| `ThreadCreateStateChange` | `0x33 (51)` | State change |
| `ThreadApplyStateChange` | `0x34 (52)` | Apply a state change |
| `ThreadStrongerBadHandleChecks` | `0x35 (53)` | Strict handle checking |
| `ThreadEffectiveIoPriority` | `0x36 (54)` | I/O priority |
| `ThreadEffectivePagePriority` | `0x37 (55)` | Page priority |
| `ThreadRundownProtection` | `0x38 (56)` | Rundown protection |
| `ThreadCrossContainerRef` | `0x39 (57)` | Cross container |
| `ThreadSecureThread` | `0x3A (58)` | Secure thread |
| `ThreadSchedulerSharedDataSlot` | `0x3B (59)` | Scheduler shared data |
| `ThreadDisallowUserKernelControlFlowTransition` | `0x3C (60)` | Disable control flow transitions |
| `ThreadUmsSchedulerSharedDataSlot` | `0x3D (61)` | UMS scheduler |
| `ThreadSchedulerSharedData` | `0x3E (62)` | Scheduler shared data |
| `ThreadTebInformationAtomic` | `0x3F (63)` | TEB atomic |
| `ThreadIndexInformation` | `0x40 (64)` | Index |
| `ThreadAltSystemCallInformation` | `0x41 (65)` | Alt system call |
| `ThreadImplicitCaseSensitivity` | `0x42 (66)` | Case sensitivity |
| `ThreadResetShadowStack` | `0x43 (67)` | Shadow stack reset |
| `ThreadXStateFeatures` | `0x44 (68)` | XState feature |
| `ThreadEffectivePowerThrottlingState` | `0x45 (69)` | Power throttling |
| `ThreadSchedulerTestResult` | `0x46 (70)` | Scheduler test |
| `ThreadWorkOnBehalfOnBehalfTicket` | `0x47 (71)` | Work on behalf |
| `ThreadParentProcessInformation` | `0x48 (72)` | Parent process |
| `ThreadShadowStackInfo` | `0x49 (73)` | Shadow stack |
| `ThreadIsSecureThread` | `0x4A (74)` | Whether it is a secure thread |
| `ThreadSchedulerSharedDataSlotForUser` | `0x4B (75)` | Scheduler slot |
| `ThreadSchedulerSharedDataForUser` | `0x4C (76)` | Scheduler data |
| `ThreadAltPrefetchParam` | `0x4D (77)` | Prefetch param |
| `ThreadMembershipInformation` | `0x4E (78)` | Membership |
