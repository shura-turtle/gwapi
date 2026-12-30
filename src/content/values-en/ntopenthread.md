---
title: "NtOpenThread values"
api: "NtOpenThread"
slug_ref: "ntopenthread"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwDesiredAccess — all THREAD_* access rights

| Name | Hex | Meaning |
|---|---|---|
| `THREAD_TERMINATE` | `0x0001` | Force-close this thread with TerminateThread |
| `THREAD_SUSPEND_RESUME` | `0x0002` | Suspend/resume with SuspendThread / ResumeThread |
| `THREAD_GET_CONTEXT` | `0x0008` | Read registers (RIP, RSP, etc.) with GetThreadContext |
| `THREAD_SET_CONTEXT` | `0x0010` | Change registers with SetThreadContext |
| `THREAD_SET_INFORMATION` | `0x0020` | Change thread information (priority, etc.) |
| `THREAD_QUERY_INFORMATION` | `0x0040` | Query full thread information |
| `THREAD_SET_THREAD_TOKEN` | `0x0080` | Attach an impersonation token to the thread |
| `THREAD_IMPERSONATE` | `0x0100` | Use this thread's token to act as it (impersonate) |
| `THREAD_DIRECT_IMPERSONATION` | `0x0200` | Directly impersonate a client thread (server use) |
| `THREAD_SET_LIMITED_INFORMATION` | `0x0400` | Change limited information |
| `THREAD_QUERY_LIMITED_INFORMATION` | `0x0800` | Query limited information. Easier to obtain than QUERY_INFORMATION |
| `THREAD_RESUME` | `0x1000` | Resume only (in newer SDKs) |
| `THREAD_ALL_ACCESS` | `0x001FFFFF` | All of the above + standard rights + SYNCHRONIZE. Do not request it if you do not need it |

The `0x0004` value does not exist in THREAD_* (it is skipped) — that is normal.

## Standard rights — basic rights present on every handle

| Name | Hex | Meaning |
|---|---|---|
| `DELETE` | `0x00010000` | Delete this object (for a process this is not terminating it; it deletes the object itself) |
| `READ_CONTROL` | `0x00020000` | Read the security descriptor (the list of who may do what) |
| `WRITE_DAC` | `0x00040000` | Modify the DACL (who may do what) |
| `WRITE_OWNER` | `0x00080000` | Change the object's owner |
| `SYNCHRONIZE` | `0x00100000` | Wait with WaitForSingleObject until this handle is signaled |
| `STANDARD_RIGHTS_REQUIRED` | `0x000F0000` | DELETE \| READ_CONTROL \| WRITE_DAC \| WRITE_OWNER combined |
| `STANDARD_RIGHTS_ALL` | `0x001F0000` | All standard rights (including SYNCHRONIZE) |
| `ACCESS_SYSTEM_SECURITY` | `0x01000000` | Read/write the SACL (audit list). Needs SeSecurityPrivilege |
| `MAXIMUM_ALLOWED` | `0x02000000` | Request the maximum access Windows can grant |
| `GENERIC_READ` | `0x80000000` | Generic read (meaning depends on the object type) |
| `GENERIC_WRITE` | `0x40000000` | Generic write |
| `GENERIC_EXECUTE` | `0x20000000` | Generic run/execute |
| `GENERIC_ALL` | `0x10000000` | Generic all rights |

Request flags combined with `|` (bitwise OR). For example `PROCESS_VM_READ | PROCESS_QUERY_INFORMATION` = `0x0010 | 0x0400` = `0x0410`.

## OBJECT_ATTRIBUTES.Attributes — flags used by Nt* APIs

| Name | Hex | Meaning |
|---|---|---|
| `OBJ_INHERIT` | `0x00000002` | A child process may inherit this handle |
| `OBJ_PERMANENT` | `0x00000010` | The object does not disappear even when all handles are closed (driver use) |
| `OBJ_EXCLUSIVE` | `0x00000020` | Only one opener may open this object |
| `OBJ_CASE_INSENSITIVE` | `0x00000040` | Name lookup is case-insensitive |
| `OBJ_OPENIF` | `0x00000080` | If the object already exists, open that one (do not create a new one) |
| `OBJ_OPENLINK` | `0x00000100` | For a symbolic link, open the link itself (not its target) |
| `OBJ_KERNEL_HANDLE` | `0x00000200` | The handle is for kernel mode only (a user program cannot use it) |
| `OBJ_FORCE_ACCESS_CHECK` | `0x00000400` | Force the access check even when opened from kernel mode |
| `OBJ_IGNORE_IMPERSONATED_DEVICEMAP` | `0x00000800` | Ignore the device map even while impersonating |
| `OBJ_DONT_REPARSE` | `0x00001000` | Do not follow the reparse point (link) |
| `OBJ_VALID_ATTRIBUTES` | `0x00001FF2` | Mask combining all the flags above |
