---
name: SYSTEM_INFORMATION_CLASS
header: winternl.h (NT native)
summary: >-
  Enum selecting what NtQuerySystemInformation asks for — process/module/handle lists all come from here.
related: [NtQuerySystemInformation, NtSetSystemInformation]
last_updated: "2026-12-31"
---

The API tools like Task Manager use internally. Ask the size first; on STATUS_INFO_LENGTH_MISMATCH retry with a bigger buffer.

## Values

| Value | Name | Meaning |
|---|---|---|
| `0` | `SystemBasicInformation` | Page size, CPU count, timer resolution |
| `1` | `SystemProcessorInformation` | Processor architecture/level |
| `2` | `SystemPerformanceInformation` | Performance counters |
| `3` | `SystemTimeOfDayInformation` | Boot time, current time |
| `4` | `SystemPathInformation` | Path information |
| `5` | `SystemProcessInformation` | Full process and thread list |
| `6` | `SystemCallCountInformation` | System call counts |
| `7` | `SystemDeviceInformation` | Device counts |
| `8` | `SystemProcessorPerformanceInformation` | Per-CPU performance |
| `9` | `SystemFlagsInformation` | System flags |
| `10` | `SystemCallTimeInformation` | System call time |
| `11` | `SystemModuleInformation` | Loaded kernel module (driver) list |
| `12` | `SystemLocksInformation` | Lock list |
| `13` | `SystemStackTraceInformation` | Stack trace information |
| `14` | `SystemPagedPoolInformation` | Paged pool information |
| `15` | `SystemNonPagedPoolInformation` | Nonpaged pool information |
| `16` | `SystemHandleInformation` | System-wide handle list |
| `17` | `SystemObjectInformation` | Object type list |
| `18` | `SystemPageFileInformation` | Page file list |
| `19` | `SystemVdmInstemulInformation` | VDM (legacy) |
| `20` | `SystemVdmBopInformation` | VDM BOP information |
| `21` | `SystemFileCacheInformation` | File cache size |
| `22` | `SystemPoolTagInformation` | Pool tag usage |
| `23` | `SystemInterruptInformation` | Interrupt counters |
| `24` | `SystemDpcBehaviorInformation` | DPC behavior |
| `25` | `SystemFullMemoryInformation` | Full memory information |
| `26` | `SystemLoadGdiDriverInformation` | Load GDI driver |
| `27` | `SystemUnloadGdiDriverInformation` | Unload GDI driver |
| `28` | `SystemTimeAdjustmentInformation` | Time adjustment |
| `29` | `SystemSummaryMemoryInformation` | Summary memory information |
| `30` | `SystemMirrorMemoryInformation` | Mirror memory information |
| `31` | `SystemPerformanceTraceInformation` | Performance trace information |
| `32` | `SystemObsolete0` | Obsolete |
| `33` | `SystemExceptionInformation` | Exception counters |
| `34` | `SystemCrashDumpStateInformation` | Crash dump state |
| `35` | `SystemKernelDebuggerInformation` | Kernel debugger present |
| `36` | `SystemContextSwitchInformation` | Context switch counters |
| `37` | `SystemRegistryQuotaInformation` | Registry quota |
| `38` | `SystemExtendServiceTableInformation` | Extend service table |
| `39` | `SystemPrioritySeperation` | Priority separation |
| `40` | `SystemVerifierAddDriverInformation` | Verifier add driver |
| `41` | `SystemVerifierRemoveDriverInformation` | Verifier remove driver |
| `42` | `SystemProcessorIdleInformation` | CPU idle time |
| `43` | `SystemLegacyDriverInformation` | Legacy driver information |
| `44` | `SystemCurrentTimeZoneInformation` | Current time zone |
| `45` | `SystemLookasideInformation` | Lookaside information |
| `46` | `SystemTimeSlipNotification` | Time slip notification |
| `47` | `SystemSessionCreate` | Session create |
| `48` | `SystemSessionDetach` | Session detach |
| `49` | `SystemSessionInformation` | Session information |
| `50` | `SystemRangeStartInformation` | System range start address |
| `51` | `SystemVerifierInformation` | Verifier information |
| `52` | `SystemVerifierThunkExtend` | Verifier thunk extend |
| `53` | `SystemSessionProcessInformation` | Session process list |
| `54` | `SystemLoadGdiDriverInSystemSpace` | Load GDI driver in system space |
| `55` | `SystemNumaProcessorMap` | NUMA processor map |
| `56` | `SystemPrefetcherInformation` | Prefetcher information |
| `57` | `SystemExtendedProcessInformation` | Extended process list |
| `58` | `SystemRecommendedSharedDataAlignment` | Recommended shared data alignment |
| `59` | `SystemComPlusPackage` | COM+ package |
| `60` | `SystemNumaAvailableMemory` | NUMA available memory |
| `61` | `SystemProcessorPowerInformation` | Processor power information |
| `62` | `SystemEmulationBasicInformation` | Emulation basic information |
| `63` | `SystemEmulationProcessorInformation` | Emulation processor information |
| `64` | `SystemExtendedHandleInformation` | Extended handle list (64-bit PIDs) |
| `65` | `SystemLostDelayedWriteInformation` | Lost delayed write information |
| `66` | `SystemBigPoolInformation` | Big pool list |
| `67` | `SystemSessionPoolTagInformation` | Session pool tag information |
| `68` | `SystemSessionMappedViewInformation` | Session mapped view information |
| `69` | `SystemHotpatchInformation` | Hotpatch information |
| `70` | `SystemObjectSecurityMode` | Object security mode |
| `71` | `SystemWatchdogTimerHandler` | Watchdog timer handler |
| `72` | `SystemWatchdogTimerInformation` | Watchdog timer information |
| `73` | `SystemLogicalProcessorInformation` | Logical processor topology |
| `74` | `SystemWow64SharedInformationObsolete` | WOW64 shared (obsolete) |
| `75` | `SystemRegisterFirmwareTableInformationHandler` | Register firmware table handler |
| `76` | `SystemFirmwareTableInformation` | Firmware table (ACPI/SMBIOS) |
| `77` | `SystemModuleInformationEx` | Module list Ex |
| `78` | `SystemVerifierTriageInformation` | Verifier triage information |
| `79` | `SystemSuperfetchInformation` | Superfetch information |
| `80` | `SystemMemoryListInformation` | Memory lists (standby/free pages) |
| `81` | `SystemFileCacheInformationEx` | File cache Ex |
| `82` | `SystemThreadPriorityClientIdInformation` | Thread priority ClientId |
| `83` | `SystemProcessorIdleCycleTimeInformation` | Processor idle cycle time |
| `84` | `SystemVerifierCancellationInformation` | Verifier cancellation information |
| `85` | `SystemProcessorPowerInformationEx` | Processor power Ex |
| `86` | `SystemRefTraceInformation` | Ref trace information |
| `87` | `SystemSpecialPoolInformation` | Special pool information |
| `88` | `SystemProcessIdInformation` | Image name from PID |
| `89` | `SystemErrorPortInformation` | Error port information |
| `90` | `SystemBootEnvironmentInformation` | Boot environment information |
| `91` | `SystemHypervisorInformation` | Hypervisor information |
| `92` | `SystemVerifierInformationEx` | Verifier Ex |
| `93` | `SystemTimeZoneInformation` | Time zone information |
| `94` | `SystemImageFileExecutionOptionsInformation` | Image File Execution Options |
| `95` | `SystemCoverageInformation` | Coverage information |
| `96` | `SystemPrefetchPatchInformation` | Prefetch patch information |
| `97` | `SystemVerifierFaultsInformation` | Verifier faults |
| `98` | `SystemSystemPartitionInformation` | System partition information |
| `99` | `SystemSystemDiskInformation` | System disk information |
| `100` | `SystemProcessorPerformanceDistribution` | Processor performance distribution |
| `101` | `SystemNumaProximityNodeInformation` | NUMA proximity node |
| `102` | `SystemDynamicTimeZoneInformation` | Dynamic time zone |
| `103` | `SystemCodeIntegrityInformation` | Code integrity (HVCI, etc.) |
| `104` | `SystemProcessorMicrocodeUpdateInformation` | Processor microcode update |
| `105` | `SystemProcessorBrandString` | Processor brand string |
| `106` | `SystemVirtualAddressInformation` | Virtual address information |
| `107` | `SystemLogicalProcessorAndGroupInformation` | Logical processor and group |
| `108` | `SystemProcessorCycleTimeInformation` | Processor cycle time |
| `109` | `SystemStoreInformation` | Store information |
| `110` | `SystemRegistryAppendString` | Registry append string |
| `111` | `SystemAitSamplingValue` | AIT sampling value |
| `112` | `SystemVsmProtectionInformation` | VSM protection information |
| `113` | `SystemCpuSetInformation` | CPU set information |
| `114` | `SystemCpuSetTagInformation` | CPU set tag information |
| `115` | `SystemWin32WerStartCallout` | Win32 WER start callout |
| `116` | `SystemSecureBootPolicyInformation` | Secure Boot policy |
| `117` | `SystemCodeIntegrityPolicyInformation` | Code integrity policy |
| `118` | `SystemIsolatedUserModeInformation` | Isolated user mode |
| `119` | `SystemHardwareSecurityTestInterfaceResultsInformation` | HSTI results |
| `120` | `SystemSingleModuleInformation` | Single module information |
| `121` | `SystemAllowedCpuSetsInformation` | Allowed CPU sets |
| `122` | `SystemDmaProtectionInformation` | DMA protection information |
| `123` | `SystemInterruptCpuSetsInformation` | Interrupt CPU sets |
| `124` | `SystemSecureBootInformation` | Secure Boot state |
| `125` | `SystemCodeIntegrityPolicyFullInformation` | Code integrity policy full |
| `126` | `SystemAffinitizedInterruptProcessorInformation` | Affinitized interrupt processor |
| `127` | `SystemRootSiloInformation` | Root silo information |

## Pitfalls

- SystemProcessInformation returns every process with its threads in one buffer — entries chain via NextEntryOffset.
- New classes arrive with each version — beyond 127 values may shift by Windows build.
