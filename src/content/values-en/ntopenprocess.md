---
title: "NtOpenProcess values"
api: "NtOpenProcess"
slug_ref: "ntopenprocess"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwDesiredAccess — all PROCESS_* access rights

| Name | Hex | Meaning |
|---|---|---|
| `PROCESS_TERMINATE` | `0x0001` | Force-close this process with TerminateProcess |
| `PROCESS_CREATE_THREAD` | `0x0002` | Create a new thread in this process (CreateRemoteThread) |
| `PROCESS_SET_SESSIONID` | `0x0004` | Set the session ID (internal system use; normally not needed) |
| `PROCESS_VM_OPERATION` | `0x0008` | Modify its memory with VirtualAllocEx / VirtualProtectEx |
| `PROCESS_VM_READ` | `0x0010` | Read its memory with ReadProcessMemory |
| `PROCESS_VM_WRITE` | `0x0020` | Write into its memory with WriteProcessMemory |
| `PROCESS_DUP_HANDLE` | `0x0040` | Duplicate its handles with DuplicateHandle |
| `PROCESS_CREATE_PROCESS` | `0x0080` | Create a new process using this process as the parent |
| `PROCESS_SET_QUOTA` | `0x0100` | Set the memory quota (limit) |
| `PROCESS_SET_INFORMATION` | `0x0200` | Change process information such as SetPriorityClass |
| `PROCESS_QUERY_INFORMATION` | `0x0400` | Query full process information (token, PEB, etc.) |
| `PROCESS_SUSPEND_RESUME` | `0x0800` | Suspend/resume the whole process (NtSuspendProcess / NtResumeProcess) |
| `PROCESS_QUERY_LIMITED_INFORMATION` | `0x1000` | Query limited information only. Easier to obtain than QUERY_INFORMATION |
| `PROCESS_SET_LIMITED_INFORMATION` | `0x2000` | Change limited information (priority boost, etc.) |
| `PROCESS_ALL_ACCESS` | `0x001FFFFF` | All of the above + standard rights + SYNCHRONIZE. It was `0x001F0FFF` in the Windows XP/2003 era. Do not request it if you do not need it — it is more likely to fail and antivirus will suspect it |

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
