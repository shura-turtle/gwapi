---
title: "NtQueryInformationProcess values"
api: "NtQueryInformationProcess"
slug_ref: "ntqueryinformationprocess"
---

All the values used on this page are collected here — no need to look elsewhere.

## ProcessInformationClass — all classes

| Name | Hex | Meaning |
|---|---|---|
| `ProcessBasicInformation` | `0x0 (0)` | PEB address, parent PID, etc. (the most used) |
| `ProcessQuotaLimits` | `0x1 (1)` | Quota limits |
| `ProcessIoCounters` | `0x2 (2)` | I/O counters |
| `ProcessVmCounters` | `0x3 (3)` | Memory counters |
| `ProcessTimes` | `0x4 (4)` | Times |
| `ProcessBasePriority` | `0x5 (5)` | Base priority |
| `ProcessRaisePriority` | `0x6 (6)` | Priority boost |
| `ProcessDebugPort` | `0x7 (7)` | Whether a debug port exists (anti-debug) |
| `ProcessExceptionPort` | `0x8 (8)` | Exception port |
| `ProcessAccessToken` | `0x9 (9)` | Access token |
| `ProcessLdtInformation` | `0xA (10)` | LDT |
| `ProcessLdtSize` | `0xB (11)` | LDT size |
| `ProcessDefaultHardErrorMode` | `0xC (12)` | Hard error mode |
| `ProcessIoPortHandlers` | `0xD (13)` | I/O port handler |
| `ProcessPooledUsageAndLimits` | `0xE (14)` | Pool usage |
| `ProcessWorkingSetWatch` | `0xF (15)` | Working set watch |
| `ProcessUserModeIOPL` | `0x10 (16)` | User mode IOPL |
| `ProcessEnableAlignmentFaultFixup` | `0x11 (17)` | Alignment fault fixup |
| `ProcessPriorityClass` | `0x12 (18)` | Priority class |
| `ProcessWx86Information` | `0x13 (19)` | Wx86 |
| `ProcessHandleCount` | `0x14 (20)` | Handle count |
| `ProcessAffinityMask` | `0x15 (21)` | CPU affinity |
| `ProcessPriorityBoost` | `0x16 (22)` | Priority boost |
| `ProcessDeviceMap` | `0x17 (23)` | Device map |
| `ProcessSessionInformation` | `0x18 (24)` | Session information |
| `ProcessForegroundInformation` | `0x19 (25)` | Whether it is in the foreground |
| `ProcessWow64Information` | `0x1A (26)` | Whether it is WOW64 |
| `ProcessImageFileName` | `0x1B (27)` | Exe path |
| `ProcessLUIDDeviceMapsEnabled` | `0x1C (28)` | LUID device map |
| `ProcessBreakOnTermination` | `0x1D (29)` | Bugcheck on close |
| `ProcessDebugObjectHandle` | `0x1E (30)` | Debug object handle (anti-debug) |
| `ProcessDebugFlags` | `0x1F (31)` | Debug flag (anti-debug) |
| `ProcessHandleTracing` | `0x20 (32)` | Handle tracing |
| `ProcessIoPriority` | `0x21 (33)` | I/O priority |
| `ProcessExecuteFlags` | `0x22 (34)` | Execute flag (DEP) |
| `ProcessResourceManagement` | `0x23 (35)` | Resource management |
| `ProcessCookie` | `0x24 (36)` | Process cookie |
| `ProcessImageInformation` | `0x25 (37)` | Image information |
| `ProcessCycleTime` | `0x26 (38)` | Cycle time |
| `ProcessPagePriority` | `0x27 (39)` | Page priority |
| `ProcessInstrumentationCallback` | `0x28 (40)` | Instrumentation callback |
| `ProcessThreadStackAllocation` | `0x29 (41)` | Thread stack |
| `ProcessWorkingSetWatchEx` | `0x2A (42)` | Working set watch Ex |
| `ProcessImageFileNameWin32` | `0x2B (43)` | Exe path (Win32 form) |
| `ProcessImageFileMapping` | `0x2C (44)` | Image file mapping |
| `ProcessAffinityUpdateMode` | `0x2D (45)` | Affinity update mode |
| `ProcessMemoryAllocationMode` | `0x2E (46)` | Memory allocation mode |
| `ProcessGroupInformation` | `0x2F (47)` | Group |
| `ProcessTokenVirtualizationEnabled` | `0x30 (48)` | Token virtualization |
| `ProcessConsoleHostProcess` | `0x31 (49)` | Console host |
| `ProcessWindowInformation` | `0x32 (50)` | Window information |
| `ProcessHandleInformation` | `0x33 (51)` | Handle information |
| `ProcessMitigationPolicy` | `0x34 (52)` | Mitigation policy |
| `ProcessDynamicFunctionTableInformation` | `0x35 (53)` | Dynamic function table |
| `ProcessHandleCheckingMode` | `0x36 (54)` | Handle checking mode |
| `ProcessKeepAliveCount` | `0x37 (55)` | Keep alive count |
| `ProcessRevokeFileHandles` | `0x38 (56)` | Revoke file handles |
| `ProcessWorkingSetControl` | `0x39 (57)` | Working set control |
| `ProcessHandleTable` | `0x3A (58)` | Handle table |
| `ProcessCheckStackExtentsMode` | `0x3B (59)` | Stack extents mode |
| `ProcessCommandLineInformation` | `0x3C (60)` | Command line |
| `ProcessProtectionInformation` | `0x3D (61)` | Protection level (PPL) |
| `ProcessMemoryExhaustion` | `0x3E (62)` | Memory nearly exhausted |
| `ProcessFaultInformation` | `0x3F (63)` | Fault information |
| `ProcessTelemetryIdInformation` | `0x40 (64)` | Telemetry ID |
| `ProcessCommitReleaseInformation` | `0x41 (65)` | Commit release |
| `ProcessDefaultCpuSetsInformation` | `0x42 (66)` | Default CPU set |
| `ProcessAllowedCpuSetsInformation` | `0x43 (67)` | Allowed CPU set |
| `ProcessSubsystemProcess` | `0x44 (68)` | Subsystem process |
| `ProcessJobMemoryInformation` | `0x45 (69)` | Job memory |
| `ProcessInPrivate` | `0x46 (70)` | In private |
| `ProcessRaiseUMExceptionOnInvalidHandleClose` | `0x47 (71)` | Exception on invalid handle close |
| `ProcessIumChallengeResponse` | `0x48 (72)` | IUM challenge |
| `ProcessChildProcessInformation` | `0x49 (73)` | Child process |
| `ProcessHighGraphicsPriorityInformation` | `0x4A (74)` | Graphics priority |
| `ProcessSubsystemInformation` | `0x4B (75)` | Subsystem |
| `ProcessEnergyValues` | `0x4C (76)` | Energy values |
| `ProcessActivityThrottleState` | `0x4D (77)` | Activity throttle |
| `ProcessActivityThrottlePolicy` | `0x4E (78)` | Activity throttle policy |
| `ProcessWin32kSyscallFilterInformation` | `0x4F (79)` | Win32k syscall filter |
| `ProcessDisableSystemAllowedCpuSets` | `0x50 (80)` | Disable CPU sets |
| `ProcessWakeInformation` | `0x51 (81)` | Wake information |
| `ProcessEnergyTrackingState` | `0x52 (82)` | Energy tracking |
| `ProcessManageWritesToExecutableMemory` | `0x53 (83)` | Manage executable memory writes |
| `ProcessCaptureTrustletLiveDump` | `0x54 (84)` | Trustlet dump |
| `ProcessTelemetryCoverage` | `0x55 (85)` | Telemetry coverage |
| `ProcessEnclaveInformation` | `0x56 (86)` | Enclave |
| `ProcessEnableReadVmLogging` | `0x57 (87)` | Log VM reads |
| `ProcessUptimeInformation` | `0x58 (88)` | Uptime |
| `ProcessImageSection` | `0x59 (89)` | Image section |
| `ProcessDebugAuthInformation` | `0x5A (90)` | Debug auth |
| `ProcessSystemResourceManagement` | `0x5B (91)` | System resource |
| `ProcessSequenceNumber` | `0x5C (92)` | Sequence number |
| `ProcessLoaderDetour` | `0x5D (93)` | Loader detour |
| `ProcessSecurityDomainInformation` | `0x5E (94)` | Security domain |
| `ProcessCombineSecurityDomainsInformation` | `0x5F (95)` | Combine security domains |
| `ProcessEnableLogging` | `0x60 (96)` | Enable logging |
| `ProcessLeapSecondInformation` | `0x61 (97)` | Leap second |
| `ProcessFiberShadowStackAllocation` | `0x62 (98)` | Fiber shadow stack |
| `ProcessFreeFiberShadowStackAllocation` | `0x63 (99)` | Release the shadow stack |
| `ProcessAltSystemCallInformation` | `0x64 (100)` | Alt system call |
| `ProcessDynamicEHContinuationTargetsInformation` | `0x65 (101)` | EH continuation target |
| `ProcessDynamicEnforcedCetCompatibleRanges` | `0x66 (102)` | CET range |
| `ProcessCreateStateChange` | `0x67 (103)` | State change |
| `ProcessApplyStateChange` | `0x68 (104)` | Apply a state change |
| `ProcessEnableOptionalXStateFeatures` | `0x69 (105)` | XState feature |
| `ProcessAltPrefetchParam` | `0x6A (106)` | Prefetch param |
| `ProcessAssignCpuPartitions` | `0x6B (107)` | CPU partition |
| `ProcessPriorityClassEx` | `0x6C (108)` | Priority class Ex |
| `ProcessMembershipInformation` | `0x6D (109)` | Membership |

Class numbers keep growing with Windows versions. The most used are `ProcessBasicInformation` (0) — to get the PEB address, and `ProcessDebugPort` (7) and `ProcessDebugFlags` (31) — for anti-debug checks.
