---
name: GetProcessTimes
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Gives a process's time information — when it started, and
  how much CPU time it has used (kernel + user).
why_use: >-
  Used to measure how much CPU a process is eating, in Task Manager-like
  monitor tools.
related: [GetCurrentProcess, OpenProcess]
pitfalls:
  - "The times are in FILETIME form — counted in 100-nanosecond units. If you want seconds, divide by 10,000,000."
  - "For a process that hasn't died yet, the exit time has no meaning."
keywords: [process times, cpu time, filetime]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetProcessTimes(
  HANDLE     hProcess,
  LPFILETIME lpCreationTime,
  LPFILETIME lpExitTime,
  LPFILETIME lpKernelTime,
  LPFILETIME lpUserTime
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | HANDLE | The process handle. Needs `PROCESS_QUERY_INFORMATION` (or LIMITED) |
| lpCreationTime | <span class="sal sal-out">[out]</span> | LPFILETIME | The time the process started |
| lpExitTime | <span class="sal sal-out">[out]</span> | LPFILETIME | The time it closed (no meaning if it hasn't died yet) |
| lpKernelTime | <span class="sal sal-out">[out]</span> | LPFILETIME | CPU time used in kernel mode |
| lpUserTime | <span class="sal sal-out">[out]</span> | LPFILETIME | CPU time used in user mode |

## Terms

### Handle details

A handle is a handle given by Windows — it is not the thing itself. On this page —

- **`hProcess`** — a process handle. Where you get it: OpenProcess / CreateProcessW (NtOpenProcess for NT). Rights needed: must include `PROCESS_QUERY_INFORMATION`.
- **Types can't be mixed** — giving a file handle where a process is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type won't work.
- Close it when you're done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the file/process itself — a number that says "I'll use this one". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `LPFILETIME` | The address of a FILETIME struct — time recorded as a count of 100-nanosecond units since 1601 |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| `ULONGLONG` | A 64-bit unsigned integer |

## Return value

`TRUE` on success. On failure, `FALSE` + `GetLastError()`.

## Example

```c
FILETIME c, e, k, u;
GetProcessTimes(GetCurrentProcess(), &c, &e, &k, &u);
ULONGLONG cpu = ((ULONGLONG)k.dwHighDateTime << 32 | k.dwLowDateTime)
              + ((ULONGLONG)u.dwHighDateTime << 32 | u.dwLowDateTime);
printf("cpu seconds = %.2f\n", cpu / 10000000.0);
```
