---
name: QueryServiceStatusEx
dll: advapi32.dll
header: winsvc.h
category: services
status: documented
min_windows: Windows XP+
summary: >-
  Queries a service's current status — whether it is running, stopped,
  or waiting to start, and if it is running you also get its process's PID.
why_use: >-
  Because StartServiceW / ControlService are asynchronous, if you want to know whether they have finished
  you have to check repeatedly with this. Using <b>SC_STATUS_PROCESS_INFO</b>
  gets the PID at the same time.
related: [OpenServiceW, StartServiceW, ControlService, EnumServicesStatusExW]
pitfalls:
  - "If the buffer is too small it returns FALSE and puts the required size in pcbBytesNeeded. The size of one SERVICE_STATUS_PROCESS is normally enough."
  - "dwProcessId is 0 if the service is not running. If you are going to use the PID, first check whether the state is SERVICE_RUNNING."
keywords: [service, status, pid, query status, service status]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL QueryServiceStatusEx(
  SC_HANDLE      hService,
  SC_STATUS_TYPE InfoLevel,
  LPBYTE         lpBuffer,
  DWORD          cbBufSize,
  LPDWORD        pcbBytesNeeded
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hService | <span class="sal sal-in">[in]</span> | SC_HANDLE | The handle obtained from OpenServiceW (must include SERVICE_QUERY_STATUS) |
| InfoLevel | <span class="sal sal-in">[in]</span> | SC_STATUS_TYPE | Normally `SC_STATUS_PROCESS_INFO` — information that includes the PID |
| lpBuffer | <span class="sal sal-out">[out]</span> | LPBYTE | Buffer to put the result in — normally one `SERVICE_STATUS_PROCESS` |
| cbBufSize | <span class="sal sal-in">[in]</span> | DWORD | Buffer size (bytes) |
| pcbBytesNeeded | <span class="sal sal-out">[out]</span> | LPDWORD | If the buffer is not enough, the required size is put in here |

## Values

**[dwCurrentState (SERVICE_*), dwControlsAccepted, dwServiceType (SERVICE_*) Values →](/gwapi/en/api/queryservicestatusex/values/)**

## Terms

### Handle details

A handle is a value Windows gives you — it is not the object itself. On this page —

- **`hService`** — a service handle. Where it comes from: OpenServiceW. Required rights: only within the SERVICE_* access requested.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when you are done — normally CloseHandle, RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `SC_HANDLE` | A handle to a service or to the Service Control Manager. Close it with CloseServiceHandle (not CloseHandle) |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPDWORD` | The address of a DWORD variable — so the API can write the result number there |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Buffer** | A memory area where data is held temporarily. Its size must be set in advance; if it is too small, data is truncated / overflows |
| **PID** | Process ID, the number of each running program. You can see it in Task Manager |

## Return value

`TRUE` on success. Important fields — `dwCurrentState` (`SERVICE_RUNNING`, `SERVICE_STOPPED`, `SERVICE_START_PENDING`, etc.) and `dwProcessId` (PID). `FALSE` on failure; `ERROR_INSUFFICIENT_BUFFER` (122) if the buffer is small.

## Example

```c
SERVICE_STATUS_PROCESS ssp;
DWORD need;
if (!QueryServiceStatusEx(hSvc, SC_STATUS_PROCESS_INFO,
        (LPBYTE)&ssp, sizeof(ssp), &need)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
printf("state=%lu pid=%lu\n", ssp.dwCurrentState, ssp.dwProcessId);
```
