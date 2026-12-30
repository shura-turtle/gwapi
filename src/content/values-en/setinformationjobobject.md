---
title: "SetInformationJobObject values"
api: "SetInformationJobObject"
slug_ref: "setinformationjobobject"
---

## JOBOBJECTINFOCLASS enum — all information classes

| Value name | Value | Struct used | Meaning |
|---|---|---|---|
| `JobObjectBasicAccountingInformation` | `1` | `JOBOBJECT_BASIC_ACCOUNTING_INFORMATION` | Statistics such as CPU time and page faults (Query only) |
| `JobObjectBasicLimitInformation` | `2` | `JOBOBJECT_BASIC_LIMIT_INFORMATION` | Basic limits (Set/Query) |
| `JobObjectBasicProcessIdList` | `3` | `JOBOBJECT_BASIC_PROCESS_ID_LIST` | List of process PIDs in the job (Query only) |
| `JobObjectBasicUIRestrictions` | `4` | `JOBOBJECT_BASIC_UI_RESTRICTIONS` | UI restrictions (Set/Query) |
| `JobObjectSecurityLimitInformation` | `5` | `JOBOBJECT_SECURITY_LIMIT_INFORMATION` | Security limits — no longer supported after Vista |
| `JobObjectEndOfJobTimeInformation` | `6` | `JOBOBJECT_END_OF_JOB_TIME_INFORMATION` | What to do when the job time runs out (Set/Query) |
| `JobObjectAssociateCompletionPortInformation` | `7` | `JOBOBJECT_ASSOCIATE_COMPLETION_PORT` | Associating a completion port to be notified of job events (Set only) |
| `JobObjectBasicAndIoAccountingInformation` | `8` | `JOBOBJECT_BASIC_AND_IO_ACCOUNTING_INFORMATION` | CPU + I/O statistics (Query only) |
| `JobObjectExtendedLimitInformation` | `9` | `JOBOBJECT_EXTENDED_LIMIT_INFORMATION` | Full limits, including memory limits (Set/Query) — the most commonly used |
| `JobObjectJobSetInformation` | `10` | `JOBOBJECT_JOBSET_INFORMATION` | For job sets (internal use) |
| `JobObjectGroupInformation` | `11` | `USHORT` array | Processor group assignment (Set/Query) |
| `JobObjectNotificationLimitInformation` | `12` | `JOBOBJECT_NOTIFICATION_LIMIT_INFORMATION` | Thresholds for notification when a limit is exceeded (Set/Query, Windows 8+) |
| `JobObjectLimitViolationInformation` | `13` | `JOBOBJECT_LIMIT_VIOLATION_INFORMATION` | Which limit was exceeded (Query only, Windows 8+) |
| `JobObjectGroupInformationEx` | `14` | `GROUP_AFFINITY` array | Detailed processor group info (Set/Query) |
| `JobObjectCpuRateControlInformation` | `15` | `JOBOBJECT_CPU_RATE_CONTROL_INFORMATION` | CPU usage rate limit (Set/Query, Windows 8+) |
| `JobObjectCompletionFilter` | `16` | — | Internal use / not supported |
| `JobObjectCompletionCounter` | `17` | — | Internal use / not supported |
| `JobObjectFreezeInformation` | `18` | — | Internal use (freezing processes) |
| `JobObjectExtendedAccountingInformation` | `19` | — | Internal statistics |
| `JobObjectWakeInformation` | `20` | — | Internal use |
| `JobObjectBackgroundInformation` | `21` | — | Internal use |
| `JobObjectSchedulingRankBiasInformation` | `22` | — | Internal use |
| `JobObjectTimerVirtualizationInformation` | `23` | — | Internal use |
| `JobObjectCycleTimeNotification` | `24` | — | Internal use |
| `JobObjectClearEvent` | `25` | — | Internal use |
| `JobObjectInterferenceInformation` | `26` | — | Internal use |
| `JobObjectClearPeakJobMemoryUsed` | `27` | — | Clearing the peak memory record (internal use) |
| `JobObjectMemoryUsageInformation` | `28` | `JOBOBJECT_MEMORY_USAGE_INFORMATION` | Job memory usage (Query only) |
| `JobObjectSharedCommit` | `29` | — | Internal use |
| `JobObjectContainerId` | `30` | — | Container ID (internal use) |
| `JobObjectIoRateControlInformation` | `31` | `JOBOBJECT_IO_RATE_CONTROL_INFORMATION` | Disk I/O rate limit (normally used with SetIoRateControlInformationJobObject) |
| `JobObjectNetRateControlInformation` | `32` | `JOBOBJECT_NET_RATE_CONTROL_INFORMATION` | Network bandwidth limit (Set/Query) |
| `JobObjectNotificationLimitInformation2` | `33` | `JOBOBJECT_NOTIFICATION_LIMIT_INFORMATION_2` | Upgraded version of the notification thresholds (Set/Query) |
| `JobObjectLimitViolationInformation2` | `34` | `JOBOBJECT_LIMIT_VIOLATION_INFORMATION_2` | Detailed limit violation info (Query only) |

Most of the ones after 16 are only for Windows internals (silo/container) —
normal programs only use around 2, 4, 6, 7, 9, 12, 15, 32.

## JOB_OBJECT_LIMIT_* — all LimitFlags values

Flags to combine with `|` into `JOBOBJECT_BASIC_LIMIT_INFORMATION.LimitFlags`
(in the extended struct, `BasicLimitInformation.LimitFlags` as well).
The corresponding field only takes effect once its flag is set.

| Name | Hex | Meaning |
|---|---|---|
| `JOB_OBJECT_LIMIT_WORKINGSET` | `0x00000001` | Sets the minimum/maximum working set size of each process (Minimum/MaximumWorkingSetSize) |
| `JOB_OBJECT_LIMIT_PROCESS_TIME` | `0x00000002` | Per-process user-mode CPU time limit (PerProcessUserTimeLimit, 100ns units). Exceeding it gets the process closed |
| `JOB_OBJECT_LIMIT_JOB_TIME` | `0x00000004` | User-mode CPU time limit for the whole job (PerJobUserTimeLimit). Cannot be combined with PRESERVE_JOB_TIME |
| `JOB_OBJECT_LIMIT_ACTIVE_PROCESS` | `0x00000008` | Maximum number of processes that can be in the job at the same time (ActiveProcessLimit) |
| `JOB_OBJECT_LIMIT_AFFINITY` | `0x00000010` | Makes all processes use the same CPU affinity (Affinity mask) |
| `JOB_OBJECT_LIMIT_PRIORITY_CLASS` | `0x00000020` | All processes get the same priority class (PriorityClass) |
| `JOB_OBJECT_LIMIT_PRESERVE_JOB_TIME` | `0x00000040` | Keeps the previously set job time limit. Cannot be combined with JOB_TIME |
| `JOB_OBJECT_LIMIT_SCHEDULING_CLASS` | `0x00000080` | Same scheduling class (SchedulingClass, 0–9) |
| `JOB_OBJECT_LIMIT_PROCESS_MEMORY` | `0x00000100` | Per-process commit memory limit (ProcessMemoryLimit in the extended struct) |
| `JOB_OBJECT_LIMIT_JOB_MEMORY` | `0x00000200` | Combined commit memory limit for the whole job (JobMemoryLimit in the extended struct). In notifications it is also called JOB_MEMORY_HIGH |
| `JOB_OBJECT_LIMIT_DIE_ON_UNHANDLED_EXCEPTION` | `0x00000400` | On an exception, closes the process immediately without showing an error dialog (needs the extended struct) |
| `JOB_OBJECT_LIMIT_BREAKAWAY_OK` | `0x00000800` | A child created with CREATE_BREAKAWAY_FROM_JOB is allowed to leave the job (needs the extended struct) |
| `JOB_OBJECT_LIMIT_SILENT_BREAKAWAY_OK` | `0x00001000` | All child processes are automatically allowed to leave the job (needs the extended struct) |
| `JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE` | `0x00002000` | When the last job handle is closed, all processes inside are closed (needs the extended struct) — the most commonly used flag |
| `JOB_OBJECT_LIMIT_SUBSET_AFFINITY` | `0x00004000` | Allows using a subset of the affinity (Windows 7+). Must be combined with AFFINITY |
| `JOB_OBJECT_LIMIT_JOB_MEMORY_LOW` | `0x00008000` | Notifies when job memory falls below this level (for notification limits) |
| `JOB_OBJECT_LIMIT_JOB_READ_BYTES` | `0x00010000` | Notification threshold for total I/O bytes read (for notification limits) |
| `JOB_OBJECT_LIMIT_JOB_WRITE_BYTES` | `0x00020000` | Notification threshold for total I/O bytes written (for notification limits) |
| `JOB_OBJECT_LIMIT_RATE_CONTROL` | `0x00040000` | Notifies when the CPU rate limit is exceeded. Also called `JOB_OBJECT_LIMIT_CPU_RATE_CONTROL` (for notification limits) |
| `JOB_OBJECT_LIMIT_IO_RATE_CONTROL` | `0x00080000` | Notifies when the disk I/O rate limit is exceeded (for notification limit 2) |
| `JOB_OBJECT_LIMIT_NET_RATE_CONTROL` | `0x00100000` | Notifies when the network rate limit is exceeded (for notification limit 2) |

The last 6 (from 0x8000) are not for the basic/extended limit struct —
they are for the LimitFlags of the notification limit struct
(`JobObjectNotificationLimitInformation` / `...Information2`).

## JOB_OBJECT_UILIMIT_* — UI restriction flags

For the `UIRestrictionsClass` field of the `JobObjectBasicUIRestrictions` class.

| Name | Hex | Meaning |
|---|---|---|
| `JOB_OBJECT_UILIMIT_NONE` | `0x00000000` | No restrictions |
| `JOB_OBJECT_UILIMIT_HANDLES` | `0x00000001` | Blocks using other processes' USER handles |
| `JOB_OBJECT_UILIMIT_READCLIPBOARD` | `0x00000002` | Blocks reading the clipboard |
| `JOB_OBJECT_UILIMIT_WRITECLIPBOARD` | `0x00000004` | Blocks writing the clipboard |
| `JOB_OBJECT_UILIMIT_SYSTEMPARAMETERS` | `0x00000008` | Blocks changing system parameters |
| `JOB_OBJECT_UILIMIT_DISPLAYSETTINGS` | `0x00000010` | Blocks changing display settings |
| `JOB_OBJECT_UILIMIT_GLOBALATOMS` | `0x00000020` | Blocks using the global atom table |
| `JOB_OBJECT_UILIMIT_DESKTOP` | `0x00000040` | Blocks switching to / creating desktops |
| `JOB_OBJECT_UILIMIT_EXITWINDOWS` | `0x00000080` | Blocks calling ExitWindows (log off/shutdown) |
| `JOB_OBJECT_UILIMIT_ALL` | `0x000000FF` | All of the above |

## EndOfJobTimeAction values

For the `JobObjectEndOfJobTimeInformation` class — what to do when the job time runs out.

| Value name | Value | Meaning |
|---|---|---|
| `JOB_OBJECT_TERMINATE_AT_END_OF_JOB` | `0` | Closes all processes (default) |
| `JOB_OBJECT_POST_AT_END_OF_JOB` | `1` | Only notifies the completion port; the processes keep running |
