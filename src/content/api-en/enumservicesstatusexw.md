---
name: EnumServicesStatusExW
dll: advapi32.dll
header: winsvc.h
category: services
status: documented
min_windows: Windows XP+
summary: >-
  Takes the list of services on the machine all at once — name,
  state, and if running, the PID is included too.
why_use: >-
  Services.msc and Task Manager's Services tab show the list with this.
  If you write a tool that examines services, this is the main one.
related: [OpenSCManagerW, OpenServiceW, QueryServiceStatusEx]
pitfalls:
  - "You do not know the buffer size in advance — the pattern is to call once without giving a buffer, take the needed size from pcbBytesNeeded, then call again with that size."
  - "lpResumeHandle must be set to 0 on the first call. If the list is not finished, ERROR_MORE_DATA (234) comes back and you keep calling with this handle."
keywords: [service, list services, EnumServicesStatusExA, service list]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL EnumServicesStatusExW(
  SC_HANDLE  hSCManager,
  SC_ENUM_TYPE InfoLevel,
  DWORD      dwServiceType,
  DWORD      dwServiceState,
  LPBYTE     lpServices,
  DWORD      cbBufSize,
  LPDWORD    pcbBytesNeeded,
  LPDWORD    lpServicesReturned,
  LPDWORD    lpResumeHandle,
  LPCWSTR    pszGroupName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hSCManager | <span class="sal sal-in">[in]</span> | SC_HANDLE | The handle obtained from OpenSCManagerW (must include SC_MANAGER_ENUMERATE_SERVICE) |
| InfoLevel | <span class="sal sal-in">[in]</span> | SC_ENUM_TYPE | Normally `SC_ENUM_PROCESS_INFO` — information including the PID |
| dwServiceType | <span class="sal sal-in">[in]</span> | DWORD | `SERVICE_WIN32` = normal services, `SERVICE_DRIVER` = drivers |
| dwServiceState | <span class="sal sal-in">[in]</span> | DWORD | `SERVICE_STATE_ALL` = all, `SERVICE_ACTIVE` = only running, `SERVICE_INACTIVE` = only stopped |
| lpServices | <span class="sal sal-out">[out]</span> | LPBYTE | The buffer to put the result in — read as an `ENUM_SERVICE_STATUS_PROCESSW` array |
| cbBufSize | <span class="sal sal-in">[in]</span> | DWORD | The buffer size (bytes) |
| pcbBytesNeeded | <span class="sal sal-out">[out]</span> | LPDWORD | If the buffer is insufficient, the needed size is put in here |
| lpServicesReturned | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | The number of services returned |
| lpResumeHandle | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | The marker for continuing the calls — set to 0 on the first call |
| pszGroupName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Normally `NULL` (do not split by group) |

## Values

**[dwCurrentState (SERVICE_*), dwControlsAccepted, dwServiceType (SERVICE_*) Values →](/gwapi/en/api/enumservicesstatusexw/values/)**

## Terms

### Handle details

A handle is a handle given out by Windows — it is not the object itself. On this page —

- **`hSCManager`** — a service handle. Where you get it: OpenSCManagerW. Access needed: only within the SERVICE_* access requested.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number is the same, a different type will not work.
- Close it when you are done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `SC_HANDLE` | The handle of a service or of the Service Control Manager. To close it, use CloseServiceHandle (not CloseHandle) |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPDWORD` | The address of a DWORD variable — so the API can write the answer number there |
| `LPCWSTR` | The address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it and does not change it. The string must be terminated with `\0` |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Buffer** | A region of memory for holding data temporarily. Its size must be set in advance; if it is not enough, data is truncated/overflows |
| **PID** | Process ID, the number of each running program. You can see it in Task Manager |
| **NULL** | The value 0, meaning nothing / not provided. For a pointer, it points nowhere |

## Return value

On success `TRUE`. If the buffer is insufficient, `FALSE` with `ERROR_MORE_DATA` (234) comes back and pcbBytesNeeded holds the needed size.

## Example

```c
DWORD need = 0, count = 0, resume = 0;
EnumServicesStatusExW(hScm, SC_ENUM_PROCESS_INFO, SERVICE_WIN32,
    SERVICE_STATE_ALL, NULL, 0, &need, &count, &resume, NULL);
LPBYTE buf = malloc(need);
resume = 0;
if (EnumServicesStatusExW(hScm, SC_ENUM_PROCESS_INFO, SERVICE_WIN32,
        SERVICE_STATE_ALL, buf, need, &need, &count, &resume, NULL)) {
    ENUM_SERVICE_STATUS_PROCESSW *list =
        (ENUM_SERVICE_STATUS_PROCESSW *)buf;
    for (DWORD i = 0; i < count; i++)
        printf("%ls state=%lu\n", list[i].lpServiceName,
               list[i].ServiceStatusProcess.dwCurrentState);
}
free(buf);
```
