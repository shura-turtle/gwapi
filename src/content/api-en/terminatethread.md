---
name: TerminateThread
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Forcibly kills a thread from the outside. The thread gets to do no
  cleanup — if it was holding a lock, the lock stays locked.
why_use: >-
  Microsoft itself says this API really should not be used. Use it
  only as a last resort on a hung thread.
related: [TerminateProcess, ExitThread, CreateThread]
pitfalls:
  - "If you kill a thread while it holds a critical section / mutex, that lock may never open again and the whole program can deadlock."
  - "The right way is to signal the thread to stop (event/flag) and let it return on its own."
keywords: [terminate thread, kill thread, force]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL TerminateThread(
  HANDLE hThread,
  DWORD  dwExitCode
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hThread | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the thread to kill. Needs `THREAD_TERMINATE` access |
| dwExitCode | <span class="sal sal-in">[in]</span> | DWORD | Number recorded as the exit code |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Required access

| Name | Hex | Meaning |
|---|---|---|
| `THREAD_TERMINATE` | `0x0001` | The access you must request in OpenThread |

## Terms

### Handle details

A handle is something Windows hands you — it is not the object itself. On this page —

- **`hThread`** — a thread handle. Where it comes from: CreateThread / OpenThread (NtOpenThread on NT). Required access: must include `THREAD_TERMINATE`.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when you are done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle handed out by Windows. Not the file/process itself — a number saying "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Access rights** | The permissions you request when you take a handle. You cannot do more than you asked for. Asking only for what you need makes success more likely |

## Return value

`TRUE` on success. On failure, `FALSE` + `GetLastError()`.

## Example

```c
/* Only as a last resort */
TerminateThread(t, 1);
WaitForSingleObject(t, INFINITE);
CloseHandle(t);
```
