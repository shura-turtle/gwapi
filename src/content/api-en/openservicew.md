---
name: OpenServiceW
dll: advapi32.dll
header: winsvc.h
category: services
status: documented
min_windows: Windows XP+
summary: >-
  Gets a handle for working with an existing service. If you want to start it, stop it,
  or check its status, you need this handle first.
why_use: >-
  Service-control APIs such as <b>StartServiceW</b>, <b>ControlService</b>, and <b>QueryServiceStatusEx</b>
  all ask for this handle first.
related: [OpenSCManagerW, StartServiceW, ControlService, QueryServiceStatusEx, CloseServiceHandle]
pitfalls:
  - "The name is not the display name; it must be the exact service name. For example, for Windows Update you enter wuauserv."
  - "To start/stop you must ask for SERVICE_START / SERVICE_STOP access, and for most services admin is also required. If you only want to check status, ask only for SERVICE_QUERY_STATUS."
keywords: [service, open service, OpenServiceA, handle]
last_updated: "2026-12-30"
---

## Prototype

```c
SC_HANDLE OpenServiceW(
  SC_HANDLE hSCManager,
  LPCWSTR   lpServiceName,
  DWORD     dwDesiredAccess
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hSCManager | <span class="sal sal-in">[in]</span> | SC_HANDLE | The handle obtained from OpenSCManagerW |
| lpServiceName | <span class="sal sal-in">[in]</span> | LPCWSTR | The service name (not the display name) — e.g. `L"wuauserv"` |
| dwDesiredAccess | <span class="sal sal-in">[in]</span> | DWORD | What permissions you are requesting — `SERVICE_START`, `SERVICE_STOP`, `SERVICE_QUERY_STATUS`, `SERVICE_CHANGE_CONFIG`, `DELETE`, `SERVICE_ALL_ACCESS` |

## Values

**[dwDesiredAccess (SERVICE_*) Values →](/gwapi/en/api/openservicew/values/)**

## Terms

### Handle details

A handle is a value Windows gives you — it is not the object itself. On this page —

- **`hSCManager`** — a service handle. Where it comes from: OpenServiceW / OpenSCManagerW. Required rights: only within the SERVICE_* access requested.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when you are done — normally CloseHandle, RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `SC_HANDLE` | A handle to a service or to the Service Control Manager. Close it with CloseServiceHandle (not CloseHandle) |
| `LPCWSTR` | The address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it, it does not change it. The string must end with `\0` |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| **Access rights** | The permissions requested when you obtain a handle. You cannot do more than you asked for. Asking only for what you need makes success more likely |
| **NULL** | The value 0, meaning nothing / not supplied. For a pointer, it points nowhere |

## Return value

An SC_HANDLE on success, `NULL` on failure. `ERROR_SERVICE_DOES_NOT_EXIST` (1060) if the service does not exist, `ERROR_ACCESS_DENIED` (5) if access is refused.

## Example

```c
SC_HANDLE hSvc = OpenServiceW(hScm, L"wuauserv",
                              SERVICE_QUERY_STATUS | SERVICE_START);
if (!hSvc) { printf("fail: %lu\n", GetLastError()); return 1; }
/* ... StartServiceW(hSvc, 0, NULL) ... */
CloseServiceHandle(hSvc);
```
