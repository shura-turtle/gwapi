---
name: OpenSCManagerW
dll: advapi32.dll
header: winsvc.h
category: services
status: documented
min_windows: Windows XP+
summary: >-
  Gets a handle for talking to the Service Control Manager (SCM). The SCM is the part of Windows that
  starts, stops, and registers Windows services. If you want to do anything with a service,
  you start here.
why_use: >-
  It is the first step for opening a service, creating a new one, and listing them.
  You also have to ask at the same time what permissions you need, as <b>access rights</b>.
related: [OpenServiceW, CreateServiceW, EnumServicesStatusExW, CloseServiceHandle]
pitfalls:
  - "To create a new service you must ask for SC_MANAGER_CREATE_SERVICE and also be running as admin. If you only want to list services, asking for just SC_MANAGER_ENUMERATE_SERVICE is better."
  - "The handle you get is of type SC_HANDLE — do not close it with CloseHandle, only with CloseServiceHandle."
keywords: [service, scm, service control manager, OpenSCManagerA, manage service, handle]
last_updated: "2026-12-30"
---

## Prototype

```c
SC_HANDLE OpenSCManagerW(
  LPCWSTR lpMachineName,
  LPCWSTR lpDatabaseName,
  DWORD   dwDesiredAccess
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpMachineName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Which computer's SCM. `NULL` for your own machine |
| lpDatabaseName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Normally `NULL` (uses the active database) |
| dwDesiredAccess | <span class="sal sal-in">[in]</span> | DWORD | What permissions you are requesting — `SC_MANAGER_CONNECT`, `SC_MANAGER_CREATE_SERVICE`, `SC_MANAGER_ENUMERATE_SERVICE`, `SC_MANAGER_ALL_ACCESS` |

## Values

**[dwDesiredAccess Values →](/gwapi/en/api/openscmanagerw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | The address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it, it does not change it. The string must end with `\0` |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `SC_HANDLE` | A handle to a service or to the Service Control Manager. Close it with CloseServiceHandle (not CloseHandle) |
| **Access rights** | The permissions requested when you obtain a handle. You cannot do more than you asked for. Asking only for what you need makes success more likely |
| **NULL** | The value 0, meaning nothing / not supplied. For a pointer, it points nowhere |

## Return value

An SC_HANDLE on success, `NULL` on failure. The most common reason for failure — not enough access (`ERROR_ACCESS_DENIED` 5). Ask only for the access you need, and run as admin if admin is required.

## Example

```c
SC_HANDLE hScm = OpenSCManagerW(NULL, NULL, SC_MANAGER_CONNECT);
if (!hScm) { printf("fail: %lu\n", GetLastError()); return 1; }
/* ... OpenServiceW(hScm, ...) ... */
CloseServiceHandle(hScm);
```


## Malicious usage

**Attacker view** — It is the first step of the Service Persistence (T1543.003) chain — you must open the Service Control Manager first before you can create/change a service. In concept, once an attacker can open the SCM with this API they can go on to add a new service or change an existing service's binary path (related to T1543.003 / T1574.011 Service Registry Permissions Weakness). There is also opening another machine's SCM remotely for lateral movement (combined with T1021.002 SMB/Windows Admin Shares).

**Defender view** — Look at the follow-up 7045 / 4697 (Service Installed) events and Security 4624 (remote logon, Type 3). Services registry changes also show up in Sysmon 12/13.

Defense — allow only admins to open the SCM, open SMB/RPC in the firewall only where needed, and alert on every service creation.
