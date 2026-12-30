---
title: "OpenJobObjectW values"
api: "OpenJobObjectW"
slug_ref: "openjobobjectw"
---

## dwDesiredAccess — all JOB_OBJECT_* access rights

| Name | Hex | Meaning |
|---|---|---|
| `JOB_OBJECT_ASSIGN_PROCESS` | `0x0001` | Permission to add a process to the job with AssignProcessToJobObject |
| `JOB_OBJECT_SET_ATTRIBUTES` | `0x0002` | Permission to change the job's limits/settings with SetInformationJobObject |
| `JOB_OBJECT_QUERY` | `0x0004` | Permission to query job information with QueryInformationJobObject / IsProcessInJob |
| `JOB_OBJECT_TERMINATE` | `0x0008` | Permission to terminate all processes in the job with TerminateJobObject |
| `JOB_OBJECT_SET_SECURITY_ATTRIBUTES` | `0x0010` | Permission to set security limits — no longer supported since Vista |
| `JOB_OBJECT_ALL_ACCESS` | `0x001F001F` | All of the above + standard rights + SYNCHRONIZE. Do not request it if you do not need it |

## Standard rights — the basic rights present on every handle

| Name | Hex | Meaning |
|---|---|---|
| `DELETE` | `0x00010000` | Permission to delete the object |
| `READ_CONTROL` | `0x00020000` | Permission to read the security descriptor (the list of who may do what) |
| `WRITE_DAC` | `0x00040000` | Permission to change the DACL (who may do what) |
| `WRITE_OWNER` | `0x00080000` | Permission to change the object owner |
| `SYNCHRONIZE` | `0x00100000` | Permission to wait with WaitForSingleObject (until all processes in the job finish) |
| `MAXIMUM_ALLOWED` | `0x02000000` | Requests the maximum access Windows can grant |

Example — if you only need to query information, request just `JOB_OBJECT_QUERY` (`0x0004`).
If you also need to assign a process, `JOB_OBJECT_ASSIGN_PROCESS | JOB_OBJECT_QUERY`
= `0x0001 | 0x0004` = `0x0005`.
