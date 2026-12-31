---
name: PROCESS_INFORMATION_CLASS
header: winternl.h (NT native)
summary: >-
  NtQueryInformationProcess/NtSetInformationProcess မှာ ဘာမေးလဲ ရွေးတဲ့ enum (PROCESSINFOCLASS)။
related: [NtQueryInformationProcess, NtSetInformationProcess]
last_updated: "2026-12-31"
---

PEB address၊ command line၊ debug port၊ mitigation policy စတာ မေးဖို့ သုံးတယ်။ Undocumented class များပြီး Windows version အလိုက် အသစ်တွေ တိုးလာတယ်။

## Values (တန်ဖိုးများ)

| Value | Name | Meaning |
|---|---|---|
| `0` | `ProcessBasicInformation` | PEB address, exit status, PID, parent PID |
| `1` | `ProcessQuotaLimits` | Quota limit တွေ |
| `2` | `ProcessIoCounters` | I/O counter တွေ |
| `3` | `ProcessVmCounters` | Virtual memory counter တွေ |
| `4` | `ProcessTimes` | Create/exit/kernel/user အချိန် |
| `5` | `ProcessBasePriority` | Base priority |
| `6` | `ProcessRaisePriority` | Priority မြှင့် (set) |
| `7` | `ProcessDebugPort` | Debug port — debugger ရှိမရှိ စစ်ဖို့ သုံးတယ် |
| `8` | `ProcessExceptionPort` | Exception port |
| `9` | `ProcessAccessToken` | Token handle ပြောင်း (set) |
| `10` | `ProcessLdtInformation` | LDT (ခေတ်ဟောင်း) |
| `11` | `ProcessLdtSize` | LDT အရွယ် |
| `12` | `ProcessDefaultHardErrorMode` | Hard error mode |
| `13` | `ProcessIoPortHandlers` | ခေတ်ဟောင်း၊ မသုံးတော့ |
| `14` | `ProcessPooledUsageAndLimits` | Pool သုံးစွဲမှု/limit |
| `15` | `ProcessWorkingSetWatch` | Working set watch |
| `16` | `ProcessUserModeIOPL` | User-mode IOPL |
| `17` | `ProcessEnableAlignmentFaultFixup` | Alignment fault fixup |
| `18` | `ProcessPriorityClass` | Priority class |
| `19` | `ProcessWx86Information` | WOW64 x86 အချက်အလက် |
| `20` | `ProcessHandleCount` | Handle အရေအတွက် |
| `21` | `ProcessAffinityMask` | CPU affinity mask |
| `22` | `ProcessPriorityBoost` | Priority boost |
| `23` | `ProcessDeviceMap` | Device map |
| `24` | `ProcessSessionInformation` | Session ID |
| `25` | `ProcessForegroundInformation` | Foreground process လား |
| `26` | `ProcessWow64Information` | WOW64 PEB address (0 ဆိုရင် native) |
| `27` | `ProcessImageFileName` | Image path (NT device path ပုံစံ) |
| `28` | `ProcessLUIDDeviceMapsEnabled` | LUID device map |
| `29` | `ProcessBreakOnTermination` | ရပ်ရင် bugcheck (critical process) |
| `30` | `ProcessDebugObjectHandle` | Debug object handle |
| `31` | `ProcessDebugFlags` | Debug flag တွေ |
| `32` | `ProcessHandleTracing` | Handle tracing |
| `33` | `ProcessIoPriority` | I/O priority |
| `34` | `ProcessExecuteFlags` | DEP/execute flag တွေ |
| `35` | `ProcessResourceManagement` | Resource management |
| `36` | `ProcessCookie` | Process cookie |
| `37` | `ProcessImageInformation` | Image အချက်အလက် |
| `38` | `ProcessCycleTime` | CPU cycle အချိန် |
| `39` | `ProcessPagePriority` | Page priority |
| `40` | `ProcessInstrumentationCallback` | Instrumentation callback |
| `41` | `ProcessThreadStackAllocation` | Thread stack allocation |
| `42` | `ProcessWorkingSetWatchEx` | Working set watch (Ex) |
| `43` | `ProcessImageFileNameWin32` | Image path (Win32 ပုံစံ) |
| `44` | `ProcessImageFileMapping` | Image file mapping |
| `45` | `ProcessAffinityUpdateMode` | Affinity update mode |
| `46` | `ProcessMemoryAllocationMode` | Memory allocation mode |
| `47` | `ProcessGroupInformation` | Processor group |
| `48` | `ProcessTokenVirtualizationEnabled` | Token virtualization |
| `49` | `ProcessConsoleHostProcess` | Console host PID |
| `50` | `ProcessWindowInformation` | Window အချက်အလက် |
| `51` | `ProcessHandleInformation` | Handle စာရင်း |
| `52` | `ProcessMitigationPolicy` | Mitigation policy (DEP/ASLR/CFG စသည်) |
| `53` | `ProcessDynamicFunctionTableInformation` | Dynamic function table |
| `54` | `ProcessHandleCheckingMode` | Handle checking mode |
| `55` | `ProcessKeepAliveCount` | Keep-alive count |
| `56` | `ProcessRevokeFileHandles` | File handle တွေ ပြန်ရုပ် |
| `57` | `ProcessWorkingSetControl` | Working set control |
| `58` | `ProcessHandleTable` | Handle table |
| `59` | `ProcessCheckStackExtentsMode` | Stack extents mode |
| `60` | `ProcessCommandLineInformation` | Command line စာသား |
| `61` | `ProcessProtectionInformation` | PPL protection level |
| `62` | `ProcessMemoryExhaustion` | Memory exhaustion |
| `63` | `ProcessFaultInformation` | Fault အချက်အလက် |
| `64` | `ProcessTelemetryIdInformation` | Telemetry ID |
| `65` | `ProcessCommitReleaseInformation` | Commit release |
| `66` | `ProcessDefaultCpuSetsInformation` | Default CPU sets |
| `67` | `ProcessAllowedCpuSetsInformation` | Allowed CPU sets |
| `68` | `ProcessSubsystemProcess` | Subsystem process လား |
| `69` | `ProcessJobMemoryInformation` | Job memory |
| `70` | `ProcessInPrivate` | InPrivate လား |
| `71` | `ProcessRaiseUMExceptionOnInvalidHandleClose` | Invalid handle ပိတ်ရင် exception |
| `72` | `ProcessIumChallengeResponse` | IUM challenge response |
| `73` | `ProcessChildProcessInformation` | Child process policy |
| `74` | `ProcessHighGraphicsPriorityInformation` | Graphics priority |
| `75` | `ProcessSubsystemInformation` | Subsystem အမျိုးအစား |
| `76` | `ProcessEnergyValues` | Energy တန်ဖိုးတွေ |
| `77` | `ProcessActivityThrottleState` | Activity throttle အခြေအနေ |
| `78` | `ProcessActivityThrottlePolicy` | Activity throttle policy |
| `79` | `ProcessWin32kSyscallFilterInformation` | Win32k syscall filter |
| `80` | `ProcessDisableSystemAllowedCpuSets` | System CPU sets ပိတ် |
| `81` | `ProcessWakeInformation` | Wake အချက်အလက် |
| `82` | `ProcessEnergyTrackingState` | Energy tracking |
| `83` | `ProcessManageWritesToExecutableMemory` | Executable memory write စီမံမှု |
| `84` | `ProcessCaptureTrustletLiveDump` | Trustlet live dump |
| `85` | `ProcessTelemetryCoverage` | Telemetry coverage |
| `86` | `ProcessEnclaveInformation` | Enclave အချက်အလက် |
| `87` | `ProcessEnableReadWriteVmLogging` | VM logging ဖွင့် |
| `88` | `ProcessUptimeInformation` | Process uptime |
| `89` | `ProcessImageSection` | Image section handle |
| `90` | `ProcessDebugAuthInformation` | Debug auth |
| `91` | `ProcessSystemResourceManagement` | System resource management |
| `92` | `ProcessSequenceNumber` | Sequence နံပါတ် |
| `93` | `ProcessLoaderDetour` | Loader detour |
| `94` | `ProcessSecurityDomainInformation` | Security domain |
| `95` | `ProcessCombineSecurityDomainsInformation` | Security domain ပေါင်း |
| `96` | `ProcessEnableLogging` | Logging ဖွင့် |
| `97` | `ProcessLeapSecondInformation` | Leap second |
| `98` | `ProcessFiberShadowStackAllocation` | Fiber shadow stack |
| `99` | `ProcessFreeFiberShadowStackAllocation` | Fiber shadow stack လွှတ် |
| `100` | `MaxProcessInfoClass` | အဆုံးမှတ် (version အလိုက် တိုးနိုင်) |

## Pitfalls (သတိထားစရာ)

- ProcessBasicInformation က documented တစ်ခုတည်းနီးပါး — ကျန်တာ undocumented များတယ်။
- ProcessDebugPort က non-zero ဆိုရင် debugger ကပ်နေတယ် (anti-debug စစ်နည်း၊ defensive အမြင်)။
