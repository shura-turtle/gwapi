---
name: WaitForSingleObject
dll: kernel32.dll
header: synchapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Waits until one object becomes "ready" (signaled). For a process it waits
  until it dies, for a thread until it finishes, for an event until SetEvent is called.
why_use: >-
  To wait for a child process to finish, to wait for a thread's work to finish,
  to synchronize with a mutex/event — the most-used waiting API on Windows.
related: [WaitForMultipleObjects, CreateProcessW, CreateThread, GetExitCodeProcess]
pitfalls:
  - "If you wait with INFINITE and the other side never finishes, your own program hangs along with it. Giving a timeout is safer."
  - "Waiting with INFINITE on the UI thread freezes the window."
  - "Once you wait on a mutex and get it, you own it — do not forget to release it with ReleaseMutex."
keywords: [wait, signaled, synchronization, timeout]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD WaitForSingleObject(
  HANDLE hHandle,
  DWORD  dwMilliseconds
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the object to wait on — process, thread, event, mutex, semaphore, etc. |
| dwMilliseconds | <span class="sal sal-in">[in]</span> | DWORD | Longest time to wait (ms). `INFINITE` waits until it finishes, `0` checks immediately and returns |

## Values

**[Return value, dwMilliseconds Values →](/gwapi/en/api/waitforsingleobject/values/)**

## Terms

### Handle details

A handle is something Windows hands you — it is not the object itself. On this page —

- **`hHandle`** — a mutex handle. Where it comes from: CreateMutexW / OpenMutexW. Required access: must include SYNCHRONIZE to wait on it.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when you are done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle handed out by Windows. Not the file/process itself — a number saying "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |

## Return value

| Value | Meaning |
|---|---|
| `WAIT_OBJECT_0` (0) | It is signaled — the wait is over |
| `WAIT_TIMEOUT` (258) | Time ran out, not finished yet |
| `WAIT_ABANDONED` (128) | The thread owning the mutex died without releasing it |
| `WAIT_FAILED` | It failed; check GetLastError() |

## Example

```c
DWORD r = WaitForSingleObject(pi.hProcess, 5000);
if (r == WAIT_TIMEOUT) {
    printf("not finished within 5 seconds\n");
}
```
