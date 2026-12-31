---
name: CloseServiceHandle
dll: advapi32.dll
header: winsvc.h
category: services
status: documented
min_windows: Windows XP+
summary: >-
  Closes an SC_HANDLE. Whether it is an SCM handle or a service handle,
  close it with this when done.
why_use: >-
  Leaving handles open wastes resources. On top of that, a service marked
  with <b>DeleteService</b> only truly disappears once all its handles are
  closed, so closing matters even more.
related: [OpenSCManagerW, OpenServiceW, CreateServiceW, DeleteService]
pitfalls:
  - "An SC_HANDLE cannot be closed with CloseHandle — only this API works."
  - "The SERVICE_STATUS_HANDLE from RegisterServiceCtrlHandlerExW does not need closing, and cannot be closed."
keywords: [service, close handle, sc_handle]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CloseServiceHandle(
  SC_HANDLE hSCObject
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hSCObject | <span class="sal sal-in">[in]</span> | SC_HANDLE | The handle to close — either an SCM handle or a service handle |

## Values

All values used on this page are collected here — no need to look elsewhere.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `TRUE` | `0x1` | Success |
| `FALSE` | `0x0` | Failure — check GetLastError() |

## Terms

### Handle details

A handle is issued by Windows — it is not the object itself. On this page —

- **`hSCObject`** — a handle to a service. Obtained from: OpenServiceW / OpenSCManagerW. Access needed: only within the SERVICE_* access requested.
- **Types cannot be mixed** — passing a file handle where a process is expected fails (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE), even if the numbers happen to match.
- Close it when done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `SC_HANDLE` | Handle to a service or to the Service Control Manager. Close it with CloseServiceHandle (not CloseHandle) |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

`TRUE` on success, `FALSE` on failure. `ERROR_INVALID_HANDLE` (6) for a bad handle.

## Example

```c
CloseServiceHandle(hSvc);
CloseServiceHandle(hScm);
```
