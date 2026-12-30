---
title: "NtQuerySystemInformation တန်ဖိုးများ"
api: "NtQuerySystemInformation"
slug_ref: "ntquerysysteminformation"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## SystemInformationClass — အမျိုးအစား အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `SystemBasicInformation` | `0x0 (0)` | CPU အရေအတွက်, page အရွယ် စသည် |
| `SystemProcessorInformation` | `0x1 (1)` | Processor အချက်အလက် |
| `SystemPerformanceInformation` | `0x2 (2)` | Performance |
| `SystemTimeOfDayInformation` | `0x3 (3)` | အချိန် |
| `SystemPathInformation` | `0x4 (4)` | Path |
| `SystemProcessInformation` | `0x5 (5)` | Process + thread စာရင်း အကုန် (အသုံးအများဆုံး) |
| `SystemCallCountInformation` | `0x6 (6)` | System call အရေအတွက် |
| `SystemDeviceInformation` | `0x7 (7)` | Device |
| `SystemProcessorPerformanceInformation` | `0x8 (8)` | CPU performance |
| `SystemFlagsInformation` | `0x9 (9)` | Flag များ |
| `SystemCallTimeInformation` | `0xA (10)` | Call အချိန် |
| `SystemModuleInformation` | `0xB (11)` | Kernel module (driver) စာရင်း |
| `SystemLocksInformation` | `0xC (12)` | Lock များ |
| `SystemStackTraceInformation` | `0xD (13)` | Stack trace |
| `SystemPagedPoolInformation` | `0xE (14)` | Paged pool |
| `SystemNonPagedPoolInformation` | `0xF (15)` | Non-paged pool |
| `SystemHandleInformation` | `0x10 (16)` | Handle စာရင်း အကုန် |
| `SystemObjectInformation` | `0x11 (17)` | Object အမျိုးအစားများ |
| `SystemPageFileInformation` | `0x12 (18)` | Pagefile |
| `SystemVdmInstemulInformation` | `0x13 (19)` | VDM |
| `SystemVdmBopInformation` | `0x14 (20)` | VDM BOP |
| `SystemFileCacheInformation` | `0x15 (21)` | File cache |
| `SystemPoolTagInformation` | `0x16 (22)` | Pool tag |
| `SystemInterruptInformation` | `0x17 (23)` | Interrupt |
| `SystemDpcBehaviorInformation` | `0x18 (24)` | DPC behavior |
| `SystemFullMemoryInformation` | `0x19 (25)` | Memory အပြည့်အစုံ |
| `SystemLoadGdiDriverInformation` | `0x1A (26)` | GDI driver load |
| `SystemUnloadGdiDriverInformation` | `0x1B (27)` | GDI driver unload |
| `SystemTimeAdjustmentInformation` | `0x1C (28)` | အချိန် ချိန်ညှိ |
| `SystemSummaryMemoryInformation` | `0x1D (29)` | Memory အကျဉ်း |
| `SystemMirrorMemoryInformation` | `0x1E (30)` | Mirror memory |
| `SystemPerformanceTraceInformation` | `0x1F (31)` | Performance trace |
| `SystemObsolete0` | `0x20 (32)` | ခေတ်ဟောင်း |
| `SystemExceptionInformation` | `0x21 (33)` | Exception |
| `SystemCrashDumpStateInformation` | `0x22 (34)` | Crash dump အခြေအနေ |
| `SystemKernelDebuggerInformation` | `0x23 (35)` | Kernel debugger ရှိလား (anti-debug) |
| `SystemContextSwitchInformation` | `0x24 (36)` | Context switch |
| `SystemRegistryQuotaInformation` | `0x25 (37)` | Registry quota |
| `SystemExtendServiceTableInformation` | `0x26 (38)` | Service table တိုး |
| `SystemPrioritySeperation` | `0x27 (39)` | Priority separation |
| `SystemVerifierAddDriverInformation` | `0x28 (40)` | Verifier driver ထည့် |
| `SystemVerifierRemoveDriverInformation` | `0x29 (41)` | Verifier driver ဖြုတ် |
| `SystemProcessorIdleInformation` | `0x2A (42)` | CPU idle |
| `SystemLegacyDriverInformation` | `0x2B (43)` | Legacy driver |
| `SystemCurrentTimeZoneInformation` | `0x2C (44)` | Time zone |
| `SystemLookasideInformation` | `0x2D (45)` | Lookaside |
| `SystemTimeSlipNotification` | `0x2E (46)` | Time slip |
| `SystemSessionCreate` | `0x2F (47)` | Session ဖန်တီး |
| `SystemSessionDetach` | `0x30 (48)` | Session ဖြုတ် |
| `SystemSessionInformation` | `0x31 (49)` | Session |
| `SystemRangeStartInformation` | `0x32 (50)` | Range start |
| `SystemVerifierInformation` | `0x33 (51)` | Verifier |
| `SystemVerifierThunkExtend` | `0x34 (52)` | Verifier thunk |
| `SystemSessionProcessInformation` | `0x35 (53)` | Session process |
| `SystemLoadGdiDriverInSystemSpace` | `0x36 (54)` | GDI driver system space |
| `SystemNumaProcessorMap` | `0x37 (55)` | NUMA processor map |
| `SystemPrefetcherInformation` | `0x38 (56)` | Prefetcher |
| `SystemExtendedProcessInformation` | `0x39 (57)` | Process အချက်အလက် အပြည့်အစုံ |
| `SystemRecommendedSharedDataAlignment` | `0x3A (58)` | Shared data alignment |
| `SystemComPlusPackage` | `0x3B (59)` | COM+ package |
| `SystemNumaAvailableMemory` | `0x3C (60)` | NUMA memory |
| `SystemProcessorPowerInformation` | `0x3D (61)` | CPU power |
| `SystemEmulationBasicInformation` | `0x3E (62)` | Emulation |
| `SystemEmulationProcessorInformation` | `0x3F (63)` | Emulation processor |
| `SystemExtendedHandleInformation` | `0x40 (64)` | Handle အပြည့်အစုံ |
| `SystemLostDelayedWriteInformation` | `0x41 (65)` | Delayed write |
| `SystemBigPoolInformation` | `0x42 (66)` | Big pool |
| `SystemSessionPoolTagInformation` | `0x43 (67)` | Session pool tag |
| `SystemSessionMappedViewInformation` | `0x44 (68)` | Session mapped view |
| `SystemHotpatchInformation` | `0x45 (69)` | Hotpatch |
| `SystemObjectSecurityMode` | `0x46 (70)` | Object security mode |
| `SystemWatchdogTimerHandler` | `0x47 (71)` | Watchdog timer |
| `SystemWatchdogTimerInformation` | `0x48 (72)` | Watchdog |
| `SystemLogicalProcessorInformation` | `0x49 (73)` | Logical processor |
| `SystemWow64SharedInformationObsolete` | `0x4A (74)` | WOW64 (ခေတ်ဟောင်း) |
| `SystemRegisterFirmwareTableInformationHandler` | `0x4B (75)` | Firmware table |
| `SystemFirmwareTableInformation` | `0x4C (76)` | Firmware table |
| `SystemModuleInformationEx` | `0x4D (77)` | Module Ex |
| `SystemVerifierTriageInformation` | `0x4E (78)` | Verifier triage |
| `SystemSuperfetchInformation` | `0x4F (79)` | Superfetch |
| `SystemMemoryListInformation` | `0x50 (80)` | Memory list |
| `SystemFileCacheInformationEx` | `0x51 (81)` | File cache Ex |
| `SystemThreadPriorityClientIdInformation` | `0x52 (82)` | Thread priority |
| `SystemProcessorIdleCycleTimeInformation` | `0x53 (83)` | CPU idle cycle |
| `SystemVerifierCancellationInformation` | `0x54 (84)` | Verifier cancel |
| `SystemProcessorPowerInformationEx` | `0x55 (85)` | CPU power Ex |
| `SystemRefTraceInformation` | `0x56 (86)` | Ref trace |
| `SystemSpecialPoolInformation` | `0x57 (87)` | Special pool |
| `SystemProcessIdInformation` | `0x58 (88)` | Process ID |
| `SystemErrorPortInformation` | `0x59 (89)` | Error port |
| `SystemBootEnvironmentInformation` | `0x5A (90)` | Boot environment |
| `SystemHypervisorInformation` | `0x5B (91)` | Hypervisor |
| `SystemVerifierInformationEx` | `0x5C (92)` | Verifier Ex |
| `SystemTimeZoneInformation` | `0x5D (93)` | Time zone |
| `SystemImageFileExecutionOptionsInformation` | `0x5E (94)` | IFEO |
| `SystemCoverageInformation` | `0x5F (95)` | Coverage |
| `SystemPrefetchPatchInformation` | `0x60 (96)` | Prefetch patch |
| `SystemVerifierFaultsInformation` | `0x61 (97)` | Verifier fault |
| `SystemSystemPartitionInformation` | `0x62 (98)` | System partition |
| `SystemSystemDiskInformation` | `0x63 (99)` | System disk |
| `SystemProcessorPerformanceDistribution` | `0x64 (100)` | CPU performance distribution |
| `SystemNumaProximityNodeInformation` | `0x65 (101)` | NUMA node |
| `SystemDynamicTimeZoneInformation` | `0x66 (102)` | Dynamic time zone |
| `SystemCodeIntegrityInformation` | `0x67 (103)` | Code integrity |
| `SystemProcessorMicrocodeUpdateInformation` | `0x68 (104)` | Microcode |
| `SystemProcessorBrandString` | `0x69 (105)` | CPU နာမည် စာသား |
| `SystemVirtualAddressInformation` | `0x6A (106)` | Virtual address |
| `SystemLogicalProcessorAndGroupInformation` | `0x6B (107)` | Logical processor + group |
| `SystemProcessorCycleTimeInformation` | `0x6C (108)` | CPU cycle time |
| `SystemStoreInformation` | `0x6D (109)` | Store |
| `SystemRegistryAppendString` | `0x6E (110)` | Registry string ထည့် |
| `SystemAitSamplingValue` | `0x6F (111)` | AIT sampling |
| `SystemVhdBootInformation` | `0x70 (112)` | VHD boot |
| `SystemCpuQuotaInformation` | `0x71 (113)` | CPU quota |
| `SystemNativeBasicInformation` | `0x72 (114)` | Native basic |
| `SystemErrorPortTimeouts` | `0x73 (115)` | Error port timeout |
| `SystemLowPriorityIoInformation` | `0x74 (116)` | Low priority I/O |
| `SystemBootEntropyInformation` | `0x75 (117)` | Boot entropy |
| `SystemVerifierCountersInformation` | `0x76 (118)` | Verifier counter |
| `SystemPagedPoolInformationEx` | `0x77 (119)` | Paged pool Ex |
| `SystemSystemPtesInformationEx` | `0x78 (120)` | System PTE |
| `SystemNodeDistanceInformation` | `0x79 (121)` | Node distance |
| `SystemAcpiAuditInformation` | `0x7A (122)` | ACPI audit |
| `SystemBasicPerformanceInformation` | `0x7B (123)` | Basic performance |
| `SystemQueryPerformanceCounterInformation` | `0x7C (124)` | Performance counter |
| `SystemSessionBigPoolInformation` | `0x7D (125)` | Session big pool |
| `SystemBootGraphicsInformation` | `0x7E (126)` | Boot graphics |
| `SystemScrubPhysicalMemoryInformation` | `0x7F (127)` | Memory scrub |
| `SystemBadPageInformation` | `0x80 (128)` | Bad page |
| `SystemProcessorProfileControlArea` | `0x81 (129)` | Processor profile |
| `SystemCombinePhysicalMemoryInformation` | `0x82 (130)` | Physical memory ပေါင်း |
| `SystemEntropyInterruptTimingInformation` | `0x83 (131)` | Entropy interrupt |
| `SystemConsoleInformation` | `0x84 (132)` | Console |
| `SystemPlatformBinaryInformation` | `0x85 (133)` | Platform binary |
| `SystemThrottleNotificationInformation` | `0x86 (134)` | Throttle |
| `SystemHypervisorProcessorCountInformation` | `0x87 (135)` | Hypervisor CPU |
| `SystemDeviceDataInformation` | `0x88 (136)` | Device data |
| `SystemDeviceDataEnumerationInformation` | `0x89 (137)` | Device data enumeration |
| `SystemMemoryTopologyInformation` | `0x8A (138)` | Memory topology |
| `SystemMemoryChannelInformation` | `0x8B (139)` | Memory channel |
| `SystemBootLogoInformation` | `0x8C (140)` | Boot logo |
| `SystemProcessorPerformanceInformationEx` | `0x8D (141)` | CPU performance Ex |
| `SystemSpare0` | `0x8E (142)` | အပို |
| `SystemSecureBootPolicyInformation` | `0x8F (143)` | Secure boot policy |
| `SystemPageFileInformationEx` | `0x90 (144)` | Pagefile Ex |
| `SystemSecureBootInformation` | `0x91 (145)` | Secure boot |
| `SystemEntropyInterruptTimingRawInformation` | `0x92 (146)` | Entropy raw |
| `SystemPortableWorkspaceEfiLauncherInformation` | `0x93 (147)` | EFI launcher |
| `SystemFullProcessInformation` | `0x94 (148)` | Process အပြည့်အစုံ |
| `SystemKernelDebuggerInformationEx` | `0x95 (149)` | Kernel debugger Ex |
| `SystemBootMetadataInformation` | `0x96 (150)` | Boot metadata |
| `SystemSoftRebootInformation` | `0x97 (151)` | Soft reboot |
| `SystemElamCertificateInformation` | `0x98 (152)` | ELAM certificate |
| `SystemOfflineDumpConfigInformation` | `0x99 (153)` | Offline dump |
| `SystemProcessorFeaturesInformation` | `0x9A (154)` | CPU feature |
| `SystemRegistryReconciliationInformation` | `0x9B (155)` | Registry reconciliation |
| `SystemEdidInformation` | `0x9C (156)` | EDID |
| `SystemManufacturingInformation` | `0x9D (157)` | Manufacturing |
| `SystemEnergyEstimationConfigInformation` | `0x9E (158)` | Energy estimation |
| `SystemHypervisorDetailInformation` | `0x9F (159)` | Hypervisor detail |
| `SystemProcessorCycleStatsInformation` | `0xA0 (160)` | CPU cycle stats |
| `SystemVmGenerationCountInformation` | `0xA1 (161)` | VM generation |
| `SystemTrustedPlatformModuleInformation` | `0xA2 (162)` | TPM |
| `SystemKernelDebuggerFlags` | `0xA3 (163)` | Kernel debugger flag |
| `SystemCodeIntegrityPolicyInformation` | `0xA4 (164)` | Code integrity policy |
| `SystemIsolatedUserModeInformation` | `0xA5 (165)` | Isolated user mode |
| `SystemHardwareSecurityTestInterfaceResultsInformation` | `0xA6 (166)` | Hardware security test |
| `SystemSingleModuleInformation` | `0xA7 (167)` | Module တစ်ခု |
| `SystemAllowedCpuSetsInformation` | `0xA8 (168)` | Allowed CPU set |
| `SystemDmaProtectionInformation` | `0xA9 (169)` | DMA protection |
| `SystemInterruptCpuSetsInformation` | `0xAA (170)` | Interrupt CPU set |
| `SystemSecureBootPolicyFullInformation` | `0xAB (171)` | Secure boot policy အပြည့်အစုံ |
| `SystemCodeIntegrityPolicyFullInformation` | `0xAC (172)` | Code integrity policy အပြည့်အစုံ |
| `SystemAffinitizedInterruptProcessorInformation` | `0xAD (173)` | Interrupt processor |
| `SystemRootSiloInformation` | `0xAE (174)` | Root silo |
| `SystemCpuSetInformation` | `0xAF (175)` | CPU set |
| `SystemCpuSetTagInformation` | `0xB0 (176)` | CPU set tag |
| `SystemWin32WerStartCallout` | `0xB1 (177)` | WER callout |
| `SystemSecureKernelProfileInformation` | `0xB2 (178)` | Secure kernel profile |
| `SystemCodeIntegrityPlatformManifestInformation` | `0xB3 (179)` | Code integrity manifest |
| `SystemInterruptSteeringInformation` | `0xB4 (180)` | Interrupt steering |
| `SystemSupportedProcessorArchitectures` | `0xB5 (181)` | ရနိုင်တဲ့ CPU architecture |
| `SystemMemoryUsageInformation` | `0xB6 (182)` | Memory သုံးစွဲမှု |
| `SystemCodeIntegrityCertificateInformation` | `0xB7 (183)` | Code integrity certificate |
| `SystemPhysicalMemoryInformation` | `0xB8 (184)` | Physical memory |
| `SystemControlFlowTransition` | `0xB9 (185)` | Control flow transition |
| `SystemKernelDebuggingAllowed` | `0xBA (186)` | Kernel debugging ရလား |
| `SystemActivityModerationExeState` | `0xBB (187)` | Activity moderation |
| `SystemActivityModerationUserSettings` | `0xBC (188)` | Activity moderation setting |
| `SystemCodeIntegrityPoliciesFullInformation` | `0xBD (189)` | Code integrity policy များ |
| `SystemCodeIntegrityUnlockInformation` | `0xBE (190)` | Code integrity unlock |
| `SystemIntegrityQuotaInformation` | `0xBF (191)` | Integrity quota |
| `SystemFlushInformation` | `0xC0 (192)` | Flush |
| `SystemProcessorIdleMaskInformation` | `0xC1 (193)` | CPU idle mask |
| `SystemSecureDumpEncryptionInformation` | `0xC2 (194)` | Secure dump encryption |
| `SystemWriteConstraintInformation` | `0xC3 (195)` | Write constraint |
| `SystemKernelVaShadowInformation` | `0xC4 (196)` | Kernel VA shadow (KVA) |
| `SystemHypervisorSharedPageInformation` | `0xC5 (197)` | Hypervisor shared page |
| `SystemFirmwareBootPerformanceInformation` | `0xC6 (198)` | Firmware boot performance |
| `SystemCodeIntegrityVerificationInformation` | `0xC7 (199)` | Code integrity verification |
| `SystemFirmwarePartitionInformation` | `0xC8 (200)` | Firmware partition |
| `SystemSpeculationControlInformation` | `0xC9 (201)` | Speculation control (Spectre) |
| `SystemDmaGuardPolicyInformation` | `0xCA (202)` | DMA guard policy |
| `SystemEnclaveLaunchControlInformation` | `0xCB (203)` | Enclave launch |
| `SystemWorkloadAllowedCpuSetsInformation` | `0xCC (204)` | Workload CPU set |
| `SystemCodeIntegrityUnlockModeInformation` | `0xCD (205)` | Code integrity unlock mode |
| `SystemLeapSecondInformation` | `0xCE (206)` | Leap second |
| `SystemFlags2Information` | `0xCF (207)` | Flag 2 |
| `SystemSecurityModelInformation` | `0xD0 (208)` | Security model |
| `SystemCodeIntegritySyntheticCacheInformation` | `0xD1 (209)` | Code integrity cache |
| `SystemFeatureConfigurationInformation` | `0xD2 (210)` | Feature configuration |
| `SystemFeatureConfigurationSectionInformation` | `0xD3 (211)` | Feature configuration section |
| `SystemFeatureUsageSubscriptionInformation` | `0xD4 (212)` | Feature usage |
| `SystemSecureSpeculationControlInformation` | `0xD5 (213)` | Secure speculation control |

Class နံပါတ်တွေက Windows version အလိုက် တိုးလာတယ်။ အသုံးအများဆုံးက `SystemProcessInformation` (5), `SystemModuleInformation` (11), `SystemHandleInformation` (16), `SystemKernelDebuggerInformation` (35)။
