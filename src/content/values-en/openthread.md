---
title: "OpenThread values"
api: "OpenThread"
slug_ref: "openthread"
---

All the values used on this page are collected here — no need to look anywhere else.

## dwDesiredAccess — all THREAD_* access rights

| Name | Hex | Meaning |
|---|---|---|
| `THREAD_TERMINATE` | `0x0001` | Permission to forcibly terminate this thread with TerminateThread |
| `THREAD_SUSPEND_RESUME` | `0x0002` | Permission to suspend/resume with SuspendThread / ResumeThread |
| `THREAD_GET_CONTEXT` | `0x0008` | Permission to read the registers (RIP, RSP, etc.) with GetThreadContext |
| `THREAD_SET_CONTEXT` | `0x0010` | Permission to change the registers with SetThreadContext |
| `THREAD_SET_INFORMATION` | `0x0020` | Permission to change thread information (priority, etc.) |
| `THREAD_QUERY_INFORMATION` | `0x0040` | Permission to query full thread information |
| `THREAD_SET_THREAD_TOKEN` | `0x0080` | Permission to assign an impersonation token to the thread |
| `THREAD_IMPERSONATE` | `0x0100` | Permission to impersonate using this thread's token (impersonate) |
| `THREAD_DIRECT_IMPERSONATION` | `0x0200` | Permission to directly impersonate a client thread (used by servers) |
| `THREAD_SET_LIMITED_INFORMATION` | `0x0400` | Permission to change some information |
| `THREAD_QUERY_LIMITED_INFORMATION` | `0x0800` | Permission to query some information. Easier to obtain than QUERY_INFORMATION |
| `THREAD_RESUME` | `0x1000` | Permission to resume only (in newer SDKs) |
| `THREAD_ALL_ACCESS` | `0x001FFFFF` | All of the above + standard rights + SYNCHRONIZE. Do not request it if you do not need it |

There is no `0x0004` value among the THREAD_* rights (it is skipped) — that is normal.

## Standard rights — the basic rights present on every handle

| Name | Hex | Meaning |
|---|---|---|
| `DELETE` | `0x00010000` | Permission to delete this object (for a process this is not the same as terminating it; it deletes the object itself) |
| `READ_CONTROL` | `0x00020000` | Permission to read the security descriptor (the list of who may do what) |
| `WRITE_DAC` | `0x00040000` | Permission to change the DACL (who may do what) |
| `WRITE_OWNER` | `0x00080000` | Permission to change the object owner |
| `SYNCHRONIZE` | `0x00100000` | Permission to wait with WaitForSingleObject until this handle finishes |
| `STANDARD_RIGHTS_REQUIRED` | `0x000F0000` | DELETE \ | READ_CONTROL \ | WRITE_DAC \ | WRITE_OWNER combined |
| `STANDARD_RIGHTS_ALL` | `0x001F0000` | All standard rights (including SYNCHRONIZE) |
| `ACCESS_SYSTEM_SECURITY` | `0x01000000` | Permission to read/write the SACL (audit list). SeSecurityPrivilege is required |
| `MAXIMUM_ALLOWED` | `0x02000000` | Requests the maximum access Windows can grant |
| `GENERIC_READ` | `0x80000000` | Generic read access (the meaning changes depending on the object type) |
| `GENERIC_WRITE` | `0x40000000` | Generic write access |
| `GENERIC_EXECUTE` | `0x20000000` | Generic run/execute access |
| `GENERIC_ALL` | `0x10000000` | All generic access |

Combine flags with `|` (bitwise OR) when requesting them. For example, `PROCESS_VM_READ | PROCESS_QUERY_INFORMATION` = `0x0010 | 0x0400` = `0x0410`.
