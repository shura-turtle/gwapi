---
title: "NtCreateSemaphore values"
api: "NtCreateSemaphore"
slug_ref: "ntcreatesemaphore"
---

All the values used on this page are collected here — no need to look elsewhere.

## DesiredAccess — SEMAPHORE_* access

| Name | Hex | Meaning |
|---|---|---|
| `SEMAPHORE_QUERY_STATE` | `0x0001` | Query the state |
| `SEMAPHORE_MODIFY_STATE` | `0x0002` | Release it |
| `SEMAPHORE_ALL_ACCESS` | `0x001F0003` | All |
| `SYNCHRONIZE` | `0x00100000` | Wait on it |

## ObjectAttributes.Attributes — OBJ_* flag

| Name | Hex | Meaning |
|---|---|---|
| `OBJ_INHERIT` | `0x00000002` | A child process can inherit it |
| `OBJ_PERMANENT` | `0x00000010` | The object remains even when all handles are closed (needs privilege) |
| `OBJ_EXCLUSIVE` | `0x00000020` | Only one opener allowed |
| `OBJ_CASE_INSENSITIVE` | `0x00000040` | Name is case-insensitive |
| `OBJ_OPENIF` | `0x00000080` | If it already exists, open that one (returns STATUS_OBJECT_NAME_EXISTS) |
| `OBJ_OPENLINK` | `0x00000100` | Open the symbolic link itself |
| `OBJ_KERNEL_HANDLE` | `0x00000200` | Kernel handle (kernel mode only) |
| `OBJ_FORCE_ACCESS_CHECK` | `0x00000400` | Force an access check |
| `OBJ_IGNORE_IMPERSONATED_DEVICEMAP` | `0x00000800` | Ignore the impersonated device map |
| `OBJ_DONT_REPARSE` | `0x00001000` | Do not follow reparse points |
