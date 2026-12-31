---
name: ControlService
dll: advapi32.dll
header: winsvc.h
category: services
status: documented
min_windows: Windows XP+
summary: >-
  Sends a command to a running service — mainly to stop it. Pause and
  continue can also be sent.
why_use: >-
  The API behind <b>net stop</b> / <b>sc stop</b>. To stop a service from
  inside a program this is the only way — and it is cleaner than killing
  the process, because the service gets time to tidy up its work.
related: [OpenServiceW, StartServiceW, QueryServiceStatusEx, RegisterServiceCtrlHandlerExW]
pitfalls:
  - "Returning TRUE does not mean the service has stopped. Poll with QueryServiceStatusEx until it reaches SERVICE_STOPPED."
  - "If the service does not accept stopping (no SERVICE_ACCEPT_STOP in dwControlsAccepted), this API fails. Stopping most services requires admin."
keywords: [service, stop service, control, net stop]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL ControlService(
  SC_HANDLE         hService,
  DWORD             dwControl,
  LPSERVICE_STATUS  lpServiceStatus
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hService | <span class="sal sal-in">[in]</span> | SC_HANDLE | Handle from OpenServiceW (must include SERVICE_STOP to stop it) |
| dwControl | <span class="sal sal-in">[in]</span> | DWORD | The command — `SERVICE_CONTROL_STOP`, `SERVICE_CONTROL_PAUSE`, `SERVICE_CONTROL_CONTINUE`, `SERVICE_CONTROL_INTERROGATE`. 128–255 are for custom commands |
| lpServiceStatus | <span class="sal sal-out">[out]</span> | LPSERVICE_STATUS | Receives the service's latest status |

## Values

**[dwControl, returned SERVICE_STATUS.dwCurrentState values →](/gwapi/en/api/controlservice/values/)**

## Terms

### Handle details

A handle is issued by Windows — it is not the object itself. On this page —

- **`hService`** — a handle to a service. Obtained from: OpenServiceW. Access needed: only within the SERVICE_* access requested.
- **Types cannot be mixed** — passing a file handle where a process is expected fails (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE), even if the numbers happen to match.
- Close it when done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `SC_HANDLE` | Handle to a service or to the Service Control Manager. Close it with CloseServiceHandle (not CloseHandle) |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

`TRUE` on success, `FALSE` on failure. `ERROR_SERVICE_NOT_ACTIVE` (1062) if the service is not running, `ERROR_INVALID_SERVICE_CONTROL` (1052) if it does not accept the command.

## Example

```c
SERVICE_STATUS st;
if (!ControlService(hSvc, SERVICE_CONTROL_STOP, &st)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
/* poll with QueryServiceStatusEx until SERVICE_STOPPED */
```
