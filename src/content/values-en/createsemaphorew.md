---
title: "CreateSemaphoreW values"
api: "CreateSemaphoreW"
slug_ref: "createsemaphorew"
---

All the values used on this page are collected here — no need to look elsewhere.

## Access rights — EVENT_* / MUTEX_* / SEMAPHORE_*

| Name | Hex | Meaning |
|---|---|---|
| `EVENT_QUERY_STATE` | `0x0001` | Permission to query the event state |
| `EVENT_MODIFY_STATE` | `0x0002` | Permission to call SetEvent/ResetEvent |
| `EVENT_ALL_ACCESS` | `0x001F0003` | All event permissions |
| `MUTEX_QUERY_STATE` | `0x0001` | Permission to query the mutex state |
| `MUTEX_MODIFY_STATE` | `0x0001` | Permission to modify the mutex (same value) |
| `MUTEX_ALL_ACCESS` | `0x001F0001` | All mutex permissions |
| `SEMAPHORE_QUERY_STATE` | `0x0001` | Permission to query the semaphore state |
| `SEMAPHORE_MODIFY_STATE` | `0x0002` | Permission to call ReleaseSemaphore |
| `SEMAPHORE_ALL_ACCESS` | `0x001F0003` | All semaphore permissions |
| `SYNCHRONIZE` | `0x00100000` | Permission to wait |
| `DELETE` | `0x00010000` | Permission to delete |
| `READ_CONTROL` | `0x00020000` | Permission to read the security descriptor |
| `WRITE_DAC` | `0x00040000` | Permission to change the access list |
| `WRITE_OWNER` | `0x00080000` | Permission to change the owner |

## Create flags

| Name | Hex | Meaning |
|---|---|---|
| `CREATE_EVENT_MANUAL_RESET` | `0x00000001` | Manual-reset event (stays signaled until ResetEvent is called) |
| `CREATE_EVENT_INITIAL_SET` | `0x00000002` | Starts out signaled |
| `CREATE_MUTEX_INITIAL_OWNER` | `0x00000001` | The creator owns the mutex |
| `CREATE_SEMAPHORE_INITIAL_COUNT` | `—` | Given via the dwInitialCount parameter, not a flag |
