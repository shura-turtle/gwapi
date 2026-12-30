---
title: "OpenProcess values"
api: "OpenProcess"
slug_ref: "openprocess"
---

All the values used on this page are collected here — no need to look anywhere else.

## dwDesiredAccess — all PROCESS_* access rights

| Name | Hex | Meaning |
|---|---|---|
| `PROCESS_TERMINATE` | `0x0001` | Permission to forcibly terminate this process with TerminateProcess |
| `PROCESS_CREATE_THREAD` | `0x0002` | Permission to create a new thread in this process (CreateRemoteThread) |
| `PROCESS_SET_SESSIONID` | `0x0004` | Permission to set the session ID (system internal use, normally not needed) |
| `PROCESS_VM_OPERATION` | `0x0008` | Permission to modify its memory with VirtualAllocEx / VirtualProtectEx |
| `PROCESS_VM_READ` | `0x0010` | Permission to read its memory with ReadProcessMemory |
| `PROCESS_VM_WRITE` | `0x0020` | Permission to write into its memory with WriteProcessMemory |
| `PROCESS_DUP_HANDLE` | `0x0040` | Permission to duplicate its handles with DuplicateHandle |
| `PROCESS_CREATE_PROCESS` | `0x0080` | Permission to create a new process using this process as the parent |
| `PROCESS_SET_QUOTA` | `0x0100` | Permission to set the memory quota (limit) |
| `PROCESS_SET_INFORMATION` | `0x0200` | Permission to change process information such as with SetPriorityClass |
| `PROCESS_QUERY_INFORMATION` | `0x0400` | Permission to query full process information (token, PEB, etc.) |
| `PROCESS_SUSPEND_RESUME` | `0x0800` | Permission to suspend/resume the whole process (NtSuspendProcess / NtResumeProcess) |
| `PROCESS_QUERY_LIMITED_INFORMATION` | `0x1000` | Permission to query only some information. Easier to obtain than QUERY_INFORMATION |
| `PROCESS_SET_LIMITED_INFORMATION` | `0x2000` | Permission to change some information (priority boost, etc.) |
| `PROCESS_ALL_ACCESS` | `0x001FFFFF` | All of the above + standard rights + SYNCHRONIZE. It was `0x001F0FFF` in the Windows XP/2003 era. Do not request it if you do not need it — it often fails and antivirus software views it with suspicion |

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
