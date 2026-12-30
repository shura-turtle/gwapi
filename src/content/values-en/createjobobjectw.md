---
title: "CreateJobObjectW values"
api: "CreateJobObjectW"
slug_ref: "createjobobjectw"
---

## All JOB_OBJECT_* access rights on a job handle

The handle you create carries all access. When you reopen it by name
(OpenJobObjectW), you must request the access you need.

| Name | Hex | Meaning |
|---|---|---|
| `JOB_OBJECT_ASSIGN_PROCESS` | `0x0001` | Permission to add a process to the job with AssignProcessToJobObject |
| `JOB_OBJECT_SET_ATTRIBUTES` | `0x0002` | Permission to change the job's limits/settings with SetInformationJobObject |
| `JOB_OBJECT_QUERY` | `0x0004` | Permission to query job information with QueryInformationJobObject / IsProcessInJob |
| `JOB_OBJECT_TERMINATE` | `0x0008` | Permission to close all processes in the job with TerminateJobObject |
| `JOB_OBJECT_SET_SECURITY_ATTRIBUTES` | `0x0010` | Permission to set security limits — not supported since Vista; set them separately on each process |
| `JOB_OBJECT_ALL_ACCESS` | `0x001F001F` | All of the above + standard rights + SYNCHRONIZE |

## Standard rights — the basic permissions on every handle

| Name | Hex | Meaning |
|---|---|---|
| `DELETE` | `0x00010000` | Permission to delete the object |
| `READ_CONTROL` | `0x00020000` | Permission to read the security descriptor (the list of who may do what) |
| `WRITE_DAC` | `0x00040000` | Permission to change the DACL (who may do what) |
| `WRITE_OWNER` | `0x00080000` | Permission to change the object's owner |
| `SYNCHRONIZE` | `0x00100000` | Permission to wait with WaitForSingleObject (until all processes in the job finish) |
| `MAXIMUM_ALLOWED` | `0x02000000` | Request the most access Windows can grant |
