---
name: NtWaitForSingleObject
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: >-
  The NT version of WaitForSingleObject. It waits until an object (thread/process/event) becomes signaled. The difference is that the timeout is given in 100-nanosecond units.
why_use: >-
  Used when you need an alertable wait (so APCs can run). Normally just use WaitForSingleObject.
related: [NtClose]
pitfalls:
  - "Documented alternative: WaitForSingleObject / WaitForSingleObjectEx."
  - "Getting the timeout unit wrong is common — it is not milliseconds, it is 100ns."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before using it. ZwWaitForSingleObject is the kernel-mode name and is identical in user mode."
keywords: [undocumented, ntdll, wait, alertable]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtWaitForSingleObject(
  HANDLE         Handle,
  BOOLEAN        Alertable,
  PLARGE_INTEGER Timeout
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| Handle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the object to wait on |
| Alertable | <span class="sal sal-inout">[in, out]</span> | BOOLEAN | If TRUE, the wait exits when an APC arrives |
| Timeout | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PLARGE_INTEGER | NULL = wait forever, negative = relative (100ns units), positive = absolute time |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Return value — NTSTATUS results

| Name | Hex | Meaning |
|---|---|---|
| `STATUS_SUCCESS / STATUS_WAIT_0` | `0x00000000` | What you were waiting for has finished |
| `STATUS_ABANDONED_WAIT_0` | `0x00000080` | The mutex owner died (abandoned) |
| `STATUS_USER_APC` | `0x000000C0` | Woken up by a user APC |
| `STATUS_ALERTED` | `0x00000101` | Woken up because the thread was alerted |
| `STATUS_TIMEOUT` | `0x00000102` | The time ran out |

The timeout is given as a `PLARGE_INTEGER` in 100-nanosecond units. Negative means how long from now, positive means an exact time. `NULL` means wait until it finishes.

## Terms

### Handle details

A handle is a value Windows gives you — it is not the object itself. On this page —

- **`Handle`** — a handle to the object. Where it comes from: the relevant create/open API. Required rights: only within the rights requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when you are done — normally CloseHandle, RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the file/process itself — it is a number saying "I will use this". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `PLARGE_INTEGER` | The address of a 64-bit integer (LARGE_INTEGER) — for large numbers such as file sizes and file pointers |
| `NTSTATUS` | The status code returned by NT APIs. `0` = success (STATUS_SUCCESS), a negative value = error. It is not the same as a Win32 error code |
| **APC** | Asynchronous Procedure Call — putting a function into a thread's work queue. It runs only when the thread reaches an alertable wait |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0x00000102 STATUS_TIMEOUT | The timeout expired |
| 0x000000C0 STATUS_USER_APC | The wait was interrupted by an incoming APC |
| 0xC0000008 STATUS_INVALID_HANDLE | Wrong handle / already closed |
