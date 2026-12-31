---
name: SYSTEM_INFORMATION_CLASS
header: winternl.h (NT native)
summary: >-
  NtQuerySystemInformation မှာ ဘာမေးလဲ ရွေးတဲ့ enum — process/module/handle စာရင်း အကုန် ဒီက ရတယ်။
related: [NtQuerySystemInformation, NtSetSystemInformation]
last_updated: "2026-12-31"
---

Task Manager လို tool တွေ အတွင်းမှာ သုံးတဲ့ API။ Buffer အရွယ်ကို အရင်မေးပြီး STATUS_INFO_LENGTH_MISMATCH ရရင် ပိုကြီးတဲ့ buffer နဲ့ ပြန်ခေါ်ရတယ်။

## Values (တန်ဖိုးများ)

| Value | Name | Meaning |
|---|---|---|
| `0` | `SystemBasicInformation` | Page size, CPU အရေအတွက်, timer resolution |
| `1` | `SystemProcessorInformation` | Processor architecture/level |
| `2` | `SystemPerformanceInformation` | Performance counter တွေ |
| `3` | `SystemTimeOfDayInformation` | Boot အချိန်, လက်ရှိအချိန် |
| `4` | `SystemPathInformation` | Path အချက်အလက် |
| `5` | `SystemProcessInformation` | Process + thread စာရင်း အကုန် |
| `6` | `SystemCallCountInformation` | System call အကြိမ်ရေ |
| `7` | `SystemDeviceInformation` | Device အရေအတွက်တွေ |
| `8` | `SystemProcessorPerformanceInformation` | CPU တစ်ခုချင်း performance |
| `9` | `SystemFlagsInformation` | System flag တွေ |
| `10` | `SystemCallTimeInformation` | System call အချိန် |
| `11` | `SystemModuleInformation` | Load ထားတဲ့ kernel module (driver) စာရင်း |
| `12` | `SystemLocksInformation` | Lock စာရင်း |
| `13` | `SystemStackTraceInformation` | Stack trace |
| `14` | `SystemPagedPoolInformation` | Paged pool |
| `15` | `SystemNonPagedPoolInformation` | Nonpaged pool |
| `16` | `SystemHandleInformation` | စက်တစ်ခုလုံး handle စာရင်း |
| `17` | `SystemObjectInformation` | Object type စာရင်း |
| `18` | `SystemPageFileInformation` | Page file စာရင်း |
| `19` | `SystemVdmInstemulInformation` | VDM (ခေတ်ဟောင်း) |
| `20` | `SystemVdmBopInformation` | VDM BOP |
| `21` | `SystemFileCacheInformation` | File cache အရွယ် |
| `22` | `SystemPoolTagInformation` | Pool tag သုံးစွဲမှု |
| `23` | `SystemInterruptInformation` | Interrupt counter တွေ |
| `24` | `SystemDpcBehaviorInformation` | DPC behavior |
| `25` | `SystemFullMemoryInformation` | Full memory |
| `26` | `SystemLoadGdiDriverInformation` | GDI driver load |
| `27` | `SystemUnloadGdiDriverInformation` | GDI driver unload |
| `28` | `SystemTimeAdjustmentInformation` | Time adjustment |
| `29` | `SystemSummaryMemoryInformation` | Memory အကျဉ်း |
| `30` | `SystemMirrorMemoryInformation` | Mirror memory |
| `31` | `SystemPerformanceTraceInformation` | Performance trace |
| `32` | `SystemObsolete0` | ခေတ်ဟောင်း |
| `33` | `SystemExceptionInformation` | Exception counter တွေ |
| `34` | `SystemCrashDumpStateInformation` | Crash dump အခြေအနေ |
| `35` | `SystemKernelDebuggerInformation` | Kernel debugger ရှိလား |
| `36` | `SystemContextSwitchInformation` | Context switch counter တွေ |
| `37` | `SystemRegistryQuotaInformation` | Registry quota |
| `38` | `SystemExtendServiceTableInformation` | Service table တိုး |
| `39` | `SystemPrioritySeperation` | Priority separation |
| `40` | `SystemVerifierAddDriverInformation` | Verifier driver ထည့် |
| `41` | `SystemVerifierRemoveDriverInformation` | Verifier driver ဖယ် |
| `42` | `SystemProcessorIdleInformation` | CPU idle အချိန် |
| `43` | `SystemLegacyDriverInformation` | Legacy driver |
| `44` | `SystemCurrentTimeZoneInformation` | Time zone |
| `45` | `SystemLookasideInformation` | Lookaside list |
| `46` | `SystemTimeSlipNotification` | Time slip notification |
| `47` | `SystemSessionCreate` | Session ဆောက် |
| `48` | `SystemSessionDetach` | Session ခွာ |
| `49` | `SystemSessionInformation` | Session အချက်အလက် |
| `50` | `SystemRangeStartInformation` | System range စတဲ့ address |
| `51` | `SystemVerifierInformation` | Verifier အချက်အလက် |
| `52` | `SystemVerifierThunkExtend` | Verifier thunk |
| `53` | `SystemSessionProcessInformation` | Session process စာရင်း |
| `54` | `SystemLoadGdiDriverInSystemSpace` | GDI driver (system space) |
| `55` | `SystemNumaProcessorMap` | NUMA processor map |
| `56` | `SystemPrefetcherInformation` | Prefetcher |
| `57` | `SystemExtendedProcessInformation` | Process စာရင်း (extended) |
| `58` | `SystemRecommendedSharedDataAlignment` | Shared data alignment |
| `59` | `SystemComPlusPackage` | COM+ package |
| `60` | `SystemNumaAvailableMemory` | NUMA လွတ် memory |
| `61` | `SystemProcessorPowerInformation` | CPU power |
| `62` | `SystemEmulationBasicInformation` | Emulation basic |
| `63` | `SystemEmulationProcessorInformation` | Emulation processor |
| `64` | `SystemExtendedHandleInformation` | Handle စာရင်း (extended, 64-bit PID) |
| `65` | `SystemLostDelayedWriteInformation` | Lost delayed write |
| `66` | `SystemBigPoolInformation` | Big pool စာရင်း |
| `67` | `SystemSessionPoolTagInformation` | Session pool tag |
| `68` | `SystemSessionMappedViewInformation` | Session mapped view |
| `69` | `SystemHotpatchInformation` | Hotpatch |
| `70` | `SystemObjectSecurityMode` | Object security mode |
| `71` | `SystemWatchdogTimerHandler` | Watchdog timer handler |
| `72` | `SystemWatchdogTimerInformation` | Watchdog timer |
| `73` | `SystemLogicalProcessorInformation` | Logical processor topology |
| `74` | `SystemWow64SharedInformationObsolete` | WOW64 shared (ခေတ်ဟောင်း) |
| `75` | `SystemRegisterFirmwareTableInformationHandler` | Firmware table handler |
| `76` | `SystemFirmwareTableInformation` | Firmware table (ACPI/SMBIOS) |
| `77` | `SystemModuleInformationEx` | Module စာရင်း (Ex) |
| `78` | `SystemVerifierTriageInformation` | Verifier triage |
| `79` | `SystemSuperfetchInformation` | Superfetch |
| `80` | `SystemMemoryListInformation` | Memory list (standby/free page တွေ) |
| `81` | `SystemFileCacheInformationEx` | File cache (Ex) |
| `82` | `SystemThreadPriorityClientIdInformation` | Thread priority + ClientId |
| `83` | `SystemProcessorIdleCycleTimeInformation` | CPU idle cycle |
| `84` | `SystemVerifierCancellationInformation` | Verifier cancellation |
| `85` | `SystemProcessorPowerInformationEx` | CPU power (Ex) |
| `86` | `SystemRefTraceInformation` | Reference trace |
| `87` | `SystemSpecialPoolInformation` | Special pool |
| `88` | `SystemProcessIdInformation` | PID ကနေ image နာမည် |
| `89` | `SystemErrorPortInformation` | Error port |
| `90` | `SystemBootEnvironmentInformation` | Boot environment |
| `91` | `SystemHypervisorInformation` | Hypervisor |
| `92` | `SystemVerifierInformationEx` | Verifier (Ex) |
| `93` | `SystemTimeZoneInformation` | Time zone အချက်အလက် |
| `94` | `SystemImageFileExecutionOptionsInformation` | IFEO |
| `95` | `SystemCoverageInformation` | Coverage |
| `96` | `SystemPrefetchPatchInformation` | Prefetch patch |
| `97` | `SystemVerifierFaultsInformation` | Verifier fault တွေ |
| `98` | `SystemSystemPartitionInformation` | System partition |
| `99` | `SystemSystemDiskInformation` | System disk |
| `100` | `SystemProcessorPerformanceDistribution` | CPU performance distribution |
| `101` | `SystemNumaProximityNodeInformation` | NUMA proximity node |
| `102` | `SystemDynamicTimeZoneInformation` | Dynamic time zone |
| `103` | `SystemCodeIntegrityInformation` | Code integrity (HVCI စသည်) |
| `104` | `SystemProcessorMicrocodeUpdateInformation` | Microcode update |
| `105` | `SystemProcessorBrandString` | CPU brand စာသား |
| `106` | `SystemVirtualAddressInformation` | Virtual address |
| `107` | `SystemLogicalProcessorAndGroupInformation` | Logical processor + group |
| `108` | `SystemProcessorCycleTimeInformation` | CPU cycle အချိန် |
| `109` | `SystemStoreInformation` | Store အချက်အလက် |
| `110` | `SystemRegistryAppendString` | Registry append string |
| `111` | `SystemAitSamplingValue` | AIT sampling |
| `112` | `SystemVsmProtectionInformation` | VSM protection |
| `113` | `SystemCpuSetInformation` | CPU sets |
| `114` | `SystemCpuSetTagInformation` | CPU set tag |
| `115` | `SystemWin32WerStartCallout` | WER start callout |
| `116` | `SystemSecureBootPolicyInformation` | Secure Boot policy |
| `117` | `SystemCodeIntegrityPolicyInformation` | Code integrity policy |
| `118` | `SystemIsolatedUserModeInformation` | Isolated user mode (IUM) |
| `119` | `SystemHardwareSecurityTestInterfaceResultsInformation` | HSTI ရလဒ် |
| `120` | `SystemSingleModuleInformation` | Module တစ်ခုတည်း |
| `121` | `SystemAllowedCpuSetsInformation` | Allowed CPU sets |
| `122` | `SystemDmaProtectionInformation` | DMA protection |
| `123` | `SystemInterruptCpuSetsInformation` | Interrupt CPU sets |
| `124` | `SystemSecureBootInformation` | Secure Boot အခြေအနေ |
| `125` | `SystemCodeIntegrityPolicyFullInformation` | Code integrity policy အပြည့် |
| `126` | `SystemAffinitizedInterruptProcessorInformation` | Interrupt processor affinity |
| `127` | `SystemRootSiloInformation` | Root silo |

## Pitfalls (သတိထားစရာ)

- SystemProcessInformation က process အားလုံး + thread တွေကို တစ်ခါတည်း ပေးတယ် — entry တွေက NextEntryOffset နဲ့ ဆက်ထားတယ်။
- အသစ် class တွေ version တိုင်း တိုးလာတယ် — 127 နောက်ပိုင်းက Windows build အလိုက် ပြောင်းနိုင်တယ်။
