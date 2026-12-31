---
name: PROCESS_INFORMATION_CLASS
header: winternl.h (NT native)
summary: >-
  Enum selecting what NtQueryInformationProcess/NtSetInformationProcess asks for (PROCESSINFOCLASS).
related: [NtQueryInformationProcess, NtSetInformationProcess]
last_updated: "2026-12-31"
---

Used to ask for the PEB address, command line, debug port, mitigation policy, and more. Many classes are undocumented and new ones appear per Windows version.

## Values

| Value | Name | Meaning |
|---|---|---|
| `0` | `ProcessBasicInformation` | PEB address, exit status, PID, parent PID |
| `1` | `ProcessQuotaLimits` | Quota limits |
| `2` | `ProcessIoCounters` | I/O counters |
| `3` | `ProcessVmCounters` | Virtual memory counters |
| `4` | `ProcessTimes` | Create/exit/kernel/user times |
| `5` | `ProcessBasePriority` | Base priority |
| `6` | `ProcessRaisePriority` | Raise priority (set) |
| `7` | `ProcessDebugPort` | Debug port — used to detect a debugger |
| `8` | `ProcessExceptionPort` | Exception port |
| `9` | `ProcessAccessToken` | Replace token handle (set) |
| `10` | `ProcessLdtInformation` | LDT (legacy) |
| `11` | `ProcessLdtSize` | LDT size |
| `12` | `ProcessDefaultHardErrorMode` | Hard error mode |
| `13` | `ProcessIoPortHandlers` | Obsolete |
| `14` | `ProcessPooledUsageAndLimits` | Pool usage and limits |
| `15` | `ProcessWorkingSetWatch` | Working set watch |
| `16` | `ProcessUserModeIOPL` | User-mode IOPL |
| `17` | `ProcessEnableAlignmentFaultFixup` | Alignment fault fixup |
| `18` | `ProcessPriorityClass` | Priority class |
| `19` | `ProcessWx86Information` | WOW64 x86 information |
| `20` | `ProcessHandleCount` | Handle count |
| `21` | `ProcessAffinityMask` | CPU affinity mask |
| `22` | `ProcessPriorityBoost` | Priority boost |
| `23` | `ProcessDeviceMap` | Device map |
| `24` | `ProcessSessionInformation` | Session ID |
| `25` | `ProcessForegroundInformation` | Is foreground process |
| `26` | `ProcessWow64Information` | WOW64 PEB address (0 means native) |
| `27` | `ProcessImageFileName` | Image path (NT device path form) |
| `28` | `ProcessLUIDDeviceMapsEnabled` | LUID device maps enabled |
| `29` | `ProcessBreakOnTermination` | Bugcheck on termination (critical process) |
| `30` | `ProcessDebugObjectHandle` | Debug object handle |
| `31` | `ProcessDebugFlags` | Debug flags |
| `32` | `ProcessHandleTracing` | Handle tracing |
| `33` | `ProcessIoPriority` | I/O priority |
| `34` | `ProcessExecuteFlags` | DEP/execute flags |
| `35` | `ProcessResourceManagement` | Resource management |
| `36` | `ProcessCookie` | Process cookie |
| `37` | `ProcessImageInformation` | Image information |
| `38` | `ProcessCycleTime` | CPU cycle time |
| `39` | `ProcessPagePriority` | Page priority |
| `40` | `ProcessInstrumentationCallback` | Instrumentation callback |
| `41` | `ProcessThreadStackAllocation` | Thread stack allocation |
| `42` | `ProcessWorkingSetWatchEx` | Working set watch (Ex) |
| `43` | `ProcessImageFileNameWin32` | Image path (Win32 form) |
| `44` | `ProcessImageFileMapping` | Image file mapping |
| `45` | `ProcessAffinityUpdateMode` | Affinity update mode |
| `46` | `ProcessMemoryAllocationMode` | Memory allocation mode |
| `47` | `ProcessGroupInformation` | Processor group |
| `48` | `ProcessTokenVirtualizationEnabled` | Token virtualization enabled |
| `49` | `ProcessConsoleHostProcess` | Console host PID |
| `50` | `ProcessWindowInformation` | Window information |
| `51` | `ProcessHandleInformation` | Handle information |
| `52` | `ProcessMitigationPolicy` | Mitigation policy (DEP/ASLR/CFG, etc.) |
| `53` | `ProcessDynamicFunctionTableInformation` | Dynamic function table |
| `54` | `ProcessHandleCheckingMode` | Handle checking mode |
| `55` | `ProcessKeepAliveCount` | Keep-alive count |
| `56` | `ProcessRevokeFileHandles` | Revoke file handles |
| `57` | `ProcessWorkingSetControl` | Working set control |
| `58` | `ProcessHandleTable` | Handle table |
| `59` | `ProcessCheckStackExtentsMode` | Stack extents mode |
| `60` | `ProcessCommandLineInformation` | Command line string |
| `61` | `ProcessProtectionInformation` | PPL protection level |
| `62` | `ProcessMemoryExhaustion` | Memory exhaustion |
| `63` | `ProcessFaultInformation` | Fault information |
| `64` | `ProcessTelemetryIdInformation` | Telemetry ID |
| `65` | `ProcessCommitReleaseInformation` | Commit release information |
| `66` | `ProcessDefaultCpuSetsInformation` | Default CPU sets |
| `67` | `ProcessAllowedCpuSetsInformation` | Allowed CPU sets |
| `68` | `ProcessSubsystemProcess` | Is subsystem process |
| `69` | `ProcessJobMemoryInformation` | Job memory information |
| `70` | `ProcessInPrivate` | Is InPrivate |
| `71` | `ProcessRaiseUMExceptionOnInvalidHandleClose` | Exception on invalid handle close |
| `72` | `ProcessIumChallengeResponse` | IUM challenge response |
| `73` | `ProcessChildProcessInformation` | Child process information |
| `74` | `ProcessHighGraphicsPriorityInformation` | High graphics priority |
| `75` | `ProcessSubsystemInformation` | Subsystem type |
| `76` | `ProcessEnergyValues` | Energy values |
| `77` | `ProcessActivityThrottleState` | Activity throttle state |
| `78` | `ProcessActivityThrottlePolicy` | Activity throttle policy |
| `79` | `ProcessWin32kSyscallFilterInformation` | Win32k syscall filter |
| `80` | `ProcessDisableSystemAllowedCpuSets` | Disable system allowed CPU sets |
| `81` | `ProcessWakeInformation` | Wake information |
| `82` | `ProcessEnergyTrackingState` | Energy tracking state |
| `83` | `ProcessManageWritesToExecutableMemory` | Manage writes to executable memory |
| `84` | `ProcessCaptureTrustletLiveDump` | Capture trustlet live dump |
| `85` | `ProcessTelemetryCoverage` | Telemetry coverage |
| `86` | `ProcessEnclaveInformation` | Enclave information |
| `87` | `ProcessEnableReadWriteVmLogging` | Enable read/write VM logging |
| `88` | `ProcessUptimeInformation` | Process uptime |
| `89` | `ProcessImageSection` | Image section handle |
| `90` | `ProcessDebugAuthInformation` | Debug auth information |
| `91` | `ProcessSystemResourceManagement` | System resource management |
| `92` | `ProcessSequenceNumber` | Sequence number |
| `93` | `ProcessLoaderDetour` | Loader detour |
| `94` | `ProcessSecurityDomainInformation` | Security domain information |
| `95` | `ProcessCombineSecurityDomainsInformation` | Combine security domains |
| `96` | `ProcessEnableLogging` | Enable logging |
| `97` | `ProcessLeapSecondInformation` | Leap second information |
| `98` | `ProcessFiberShadowStackAllocation` | Fiber shadow stack allocation |
| `99` | `ProcessFreeFiberShadowStackAllocation` | Free fiber shadow stack |
| `100` | `MaxProcessInfoClass` | End marker (grows by version) |

## Pitfalls

- ProcessBasicInformation is nearly the only documented class — the rest are mostly undocumented.
- A non-zero ProcessDebugPort means a debugger is attached (anti-debug check, defensive view).
