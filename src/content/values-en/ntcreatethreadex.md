---
title: "NtCreateThreadEx values"
api: "NtCreateThreadEx"
slug_ref: "ntcreatethreadex"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwCreationFlags — thread creation flags

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x00000000` | Runs immediately |
| `CREATE_SUSPENDED` | `0x00000004` | Starts suspended — runs only after ResumeThread |
| `STACK_SIZE_PARAM_IS_A_RESERVATION` | `0x00010000` | dwStackSize is the reserve size (not commit) |

## CreateFlags — NT thread flags

| Name | Hex | Meaning |
|---|---|---|
| `THREAD_CREATE_FLAGS_CREATE_SUSPENDED` | `0x00000001` | Starts suspended |
| `THREAD_CREATE_FLAGS_SKIP_THREAD_ATTACH` | `0x00000002` | Skip the DLL thread-attach notification |
| `THREAD_CREATE_FLAGS_HIDE_FROM_DEBUGGER` | `0x00000004` | Hide from the debugger |
| `THREAD_CREATE_FLAGS_LOADER_WORKER` | `0x00000010` | Loader worker thread |
| `THREAD_CREATE_FLAGS_SKIP_LOADER_INIT` | `0x00000020` | Skip loader init |
| `THREAD_CREATE_FLAGS_BYPASS_PROCESS_FREEZE` | `0x00000040` | Bypass process freeze |
