---
name: GetExitCodeProcess
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Asks whether a process has exited, and if so, what its exit code was.
  The exit code is the number a program returns when it finishes — normally 0 means success.
why_use: >-
  Used to check whether a child process you ran succeeded or failed.
  Build scripts and test runners decide based on this.
related: [CreateProcessW, WaitForSingleObject, TerminateProcess]
pitfalls:
  - "If the process has not died yet, it returns STILL_ACTIVE (259). But a program really could exit with code 259, so to be sure, wait with WaitForSingleObject first."
  - "The handle needs PROCESS_QUERY_INFORMATION (or LIMITED) access."
keywords: [exit code, child, process finished]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetExitCodeProcess(
  HANDLE  hProcess,
  LPDWORD lpExitCode
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the process to check |
| lpExitCode | <span class="sal sal-out">[out]</span> | LPDWORD | Receives the exit code. `STILL_ACTIVE` (259) if it has not died yet |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### lpExitCode values

| Name | Hex | Meaning |
|---|---|---|
| `STILL_ACTIVE / STATUS_PENDING` | `0x00000103 (259)` | Process still running |
| `0` | `0x0` | Finished normally |
| `CONTROL_C_EXIT` | `0xC000013A` | Exited via Ctrl+C |

## Terms

### Handle details

A handle is a handle issued by Windows — not the object itself. On this page —

- **`hProcess`** — handle of the process. Obtained from: OpenProcess / CreateProcessW (on NT, NtOpenProcess). Access needed: only within the PROCESS_* access requested — for example PROCESS_VM_READ for reading.
- **Types cannot be mixed** — passing a file handle where a process is expected causes an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the file/process itself — a number that says "use this one". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `LPDWORD` | Address of a DWORD variable — so the API can write the resulting number there |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

`TRUE` on success. `FALSE` + `GetLastError()` on failure.

## Example

```c
WaitForSingleObject(pi.hProcess, INFINITE);
DWORD code = 0;
GetExitCodeProcess(pi.hProcess, &code);
printf("exit code = %lu\n", code);
```
