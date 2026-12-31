---
name: THREAD_INFORMATION_CLASS
header: winternl.h (NT native)
summary: >-
  Enum selecting what NtQueryInformationThread/NtSetInformationThread asks for (THREADINFOCLASS).
related: [NtQueryInformationThread, NtSetInformationThread]
last_updated: "2026-12-31"
---

Used to ask for or set a thread's start address, TEB address, hide-from-debugger, and more.

## Values

| Value | Name | Meaning |
|---|---|---|
| `0` | `ThreadBasicInformation` | Exit status, TEB address, ClientId, priority |
| `1` | `ThreadTimes` | Create/exit/kernel/user times |
| `2` | `ThreadPriority` | Priority |
| `3` | `ThreadBasePriority` | Base priority |
| `4` | `ThreadAffinityMask` | CPU affinity mask |
| `5` | `ThreadImpersonationToken` | Impersonation token |
| `6` | `ThreadDescriptorTableEntry` | Descriptor table entry |
| `7` | `ThreadEnableAlignmentFaultFixup` | Alignment fault fixup |
| `8` | `ThreadEventPair` | Event pair |
| `9` | `ThreadQuerySetWin32StartAddress` | Win32 start address |
| `10` | `ThreadZeroTlsCell` | Zero a TLS cell |
| `11` | `ThreadPerformanceCount` | Performance count |
| `12` | `ThreadAmILastThread` | Am I the last thread |
| `13` | `ThreadIdealProcessor` | Ideal processor |
| `14` | `ThreadPriorityBoost` | Priority boost |
| `15` | `ThreadSetTlsArrayAddress` | Set TLS array address |
| `16` | `ThreadIsIoPending` | Is I/O pending |
| `17` | `ThreadHideFromDebugger` | Hide from debugger (set) |
| `18` | `ThreadBreakOnTermination` | Bugcheck on termination |
| `19` | `ThreadSwitchLegacyState` | Switch legacy state |
| `20` | `ThreadIsTerminated` | Is terminated |
| `21` | `ThreadLastSystemCall` | Last system call |
| `22` | `ThreadIoPriority` | I/O priority |
| `23` | `ThreadCycleTime` | CPU cycle time |
| `24` | `ThreadPagePriority` | Page priority |
| `25` | `ThreadActualBasePriority` | Actual base priority |
| `26` | `ThreadTebInformation` | TEB information |
| `27` | `ThreadCSwitchMon` | Context switch monitor |
| `28` | `ThreadCSwitchPmu` | Context switch PMU |
| `29` | `ThreadWow64Context` | WOW64 context |
| `30` | `ThreadGroupInformation` | Group information |
| `31` | `ThreadUmsInformation` | UMS information |
| `32` | `ThreadCounterProfiling` | Counter profiling |
| `33` | `ThreadIdealProcessorEx` | Ideal processor (Ex) |
| `34` | `ThreadCpuAccountingInformation` | CPU accounting information |
| `35` | `ThreadSuspendCount` | Suspend count |
| `36` | `ThreadHeterogeneousCpuPolicy` | Heterogeneous CPU policy |
| `37` | `ThreadContainerId` | Container ID |
| `38` | `ThreadNameInformation` | Thread name (SetThreadDescription) |
| `39` | `ThreadSelectedCpuSets` | Selected CPU sets |
| `40` | `ThreadSystemThreadInformation` | System thread information |
| `41` | `ThreadActualGroupAffinity` | Actual group affinity |
| `42` | `ThreadDynamicCodePolicyInfo` | Dynamic code policy info |
| `43` | `ThreadExplicitCaseSensitivity` | Explicit case sensitivity |
| `44` | `ThreadWorkOnBehalfTicket` | Work-on-behalf ticket |
| `45` | `ThreadSubsystemInformation` | Subsystem type |
| `46` | `ThreadDbgkWerReportActive` | Dbgk WER report active |
| `47` | `ThreadAttachContainer` | Attach container |
| `48` | `ThreadManageWritesToExecutableMemory` | Manage writes to executable memory |
| `49` | `ThreadPowerThrottlingState` | Power throttling state |
| `50` | `ThreadWorkloadClass` | Workload class |
| `51` | `ThreadCreateStateChange` | Create state change |
| `52` | `ThreadApplyStateChange` | Apply state change |
| `53` | `ThreadStrongerBadHandleChecks` | Stronger bad handle checks |
| `54` | `ThreadEffectiveIoPriority` | Effective I/O priority |
| `55` | `ThreadEffectivePagePriority` | Effective page priority |
| `56` | `MaxThreadInfoClass` | End marker |

## Pitfalls

- ThreadHideFromDebugger is an anti-debug technique — worth knowing on the defender side.
- ThreadQuerySetWin32StartAddress tells where a thread started — useful when checking for injection.
