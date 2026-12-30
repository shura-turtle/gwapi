---
title: "QueryInformationJobObject values"
api: "QueryInformationJobObject"
slug_ref: "queryinformationjobobject"
---

## JOBOBJECTINFOCLASS enum — all information classes

| Value name | Value | Struct used | Meaning |
|---|---|---|---|
| `JobObjectBasicAccountingInformation` | `1` | `JOBOBJECT_BASIC_ACCOUNTING_INFORMATION` | Statistics: CPU time, page faults, process counts (Query only) |
| `JobObjectBasicLimitInformation` | `2` | `JOBOBJECT_BASIC_LIMIT_INFORMATION` | Basic limits (Set/Query) |
| `JobObjectBasicProcessIdList` | `3` | `JOBOBJECT_BASIC_PROCESS_ID_LIST` | List of process PIDs in the job (Query only) |
| `JobObjectBasicUIRestrictions` | `4` | `JOBOBJECT_BASIC_UI_RESTRICTIONS` | UI restrictions (Set/Query) |
| `JobObjectSecurityLimitInformation` | `5` | `JOBOBJECT_SECURITY_LIMIT_INFORMATION` | Security limits — no longer supported after Vista |
| `JobObjectEndOfJobTimeInformation` | `6` | `JOBOBJECT_END_OF_JOB_TIME_INFORMATION` | What to do when the job time runs out (Set/Query) |
| `JobObjectAssociateCompletionPortInformation` | `7` | `JOBOBJECT_ASSOCIATE_COMPLETION_PORT` | Associating a completion port (Set only — cannot be queried) |
| `JobObjectBasicAndIoAccountingInformation` | `8` | `JOBOBJECT_BASIC_AND_IO_ACCOUNTING_INFORMATION` | CPU + I/O statistics (Query only) |
| `JobObjectExtendedLimitInformation` | `9` | `JOBOBJECT_EXTENDED_LIMIT_INFORMATION` | Full limits, including memory limits (Set/Query) |
| `JobObjectJobSetInformation` | `10` | `JOBOBJECT_JOBSET_INFORMATION` | For job sets (internal use) |
| `JobObjectGroupInformation` | `11` | `USHORT` array | Processor group assignment (Set/Query) |
| `JobObjectNotificationLimitInformation` | `12` | `JOBOBJECT_NOTIFICATION_LIMIT_INFORMATION` | Notification thresholds (Set/Query, Windows 8+) |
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
| `JobObjectMemoryUsageInformation` | `28` | `JOBOBJECT_MEMORY_USAGE_INFORMATION` | Job memory usage — current and peak (Query only) |
| `JobObjectSharedCommit` | `29` | — | Internal use |
| `JobObjectContainerId` | `30` | — | Container ID (internal use) |
| `JobObjectIoRateControlInformation` | `31` | `JOBOBJECT_IO_RATE_CONTROL_INFORMATION` | Disk I/O rate limit (normally used with QueryIoRateControlInformationJobObject) |
| `JobObjectNetRateControlInformation` | `32` | `JOBOBJECT_NET_RATE_CONTROL_INFORMATION` | Network bandwidth limit (Set/Query) |
| `JobObjectNotificationLimitInformation2` | `33` | `JOBOBJECT_NOTIFICATION_LIMIT_INFORMATION_2` | Upgraded version of the notification thresholds (Set/Query) |
| `JobObjectLimitViolationInformation2` | `34` | `JOBOBJECT_LIMIT_VIOLATION_INFORMATION_2` | Detailed limit violation info (Query only) |

## JOBOBJECT_BASIC_ACCOUNTING_INFORMATION fields (class 1)

The most commonly used query — statistics for the whole job.

| Field | Meaning |
|---|---|
| TotalUserTime | Total user-mode CPU time used by all processes in the job (100ns units) |
| TotalKernelTime | Total kernel-mode CPU time (100ns units) |
| ThisPeriodTotalUserTime | User CPU time within the current time-limit period |
| ThisPeriodTotalKernelTime | Kernel CPU time within the current period |
| TotalPageFaultCount | Total number of page faults |
| TotalProcesses | Total number of processes that have ever been in the job |
| ActiveProcesses | Number of processes currently in the job |
| TotalTerminatedProcesses | Number of processes closed because of a limit |

## JOBOBJECT_BASIC_PROCESS_ID_LIST fields (class 3)

| Field | Meaning |
|---|---|
| NumberOfAssignedProcesses | Total number of processes assigned to the job |
| NumberOfProcessIdsInList | Number of PIDs actually present in the list below (if the buffer is small, this is less than the assigned count) |
| ProcessIdList[] | Array of PIDs in order (ULONG_PTR values) |
