---
name: SetThreadPriority
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Sets a thread's priority level. A higher-priority thread is given
  more CPU time.
why_use: >-
  Used to prioritize important work (audio, UI) and to
  deprioritize background work.
related: [GetCurrentThread, CreateThread]
pitfalls:
  - "Setting the highest priority is not always good — other threads may starve without CPU (starvation)."
  - "Thread priority is combined with the process priority class to decide the final priority."
keywords: [priority, thread priority, cpu]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetThreadPriority(
  HANDLE hThread,
  int    nPriority
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hThread | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the thread. `THREAD_SET_INFORMATION` access is required |
| nPriority | <span class="sal sal-in">[in]</span> | int | From `THREAD_PRIORITY_LOWEST` (-2) to `THREAD_PRIORITY_TIME_CRITICAL` (15). Normally `THREAD_PRIORITY_NORMAL` (0) |

## Values

**[nPriority Values →](/gwapi/en/api/setthreadpriority/values/)**

## Terms

### Handle details

A handle is a handle issued by Windows — it is not the object itself. On this page —

- **`hThread`** — handle of the thread. Where it comes from: CreateThread / OpenThread (NtOpenThread on NT). Required rights: must include `THREAD_SET_INFORMATION`.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the file/process itself — a number that says "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `int` | 32-bit integer (can be negative) |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Access rights** | The rights requested when taking a handle. You cannot do more than you requested. Requesting only what you need makes success more likely |

## Return value

On success `TRUE`. On failure `FALSE` + `GetLastError()`.

## Example

```c
SetThreadPriority(GetCurrentThread(), THREAD_PRIORITY_ABOVE_NORMAL);
```
