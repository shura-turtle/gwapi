---
name: NtOpenProcess
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: >-
  The NT version of OpenProcess. It obtains a process handle using a CLIENT_ID (process+thread id pair) instead of a PID.
why_use: >-
  Used when you want to call directly, bypassing the Win32 layer, or try access that OpenProcess does not grant. Normally you should just use OpenProcess.
related: [OpenProcess, NtClose]
pitfalls:
  - "Documented alternative: OpenProcess — for normal work, just use that."
  - "Putting a wrong UniqueThread in CLIENT_ID tends to return STATUS_INVALID_PARAMETER."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before use. ZwOpenProcess is the kernel-mode name and is identical in user mode."
keywords: [undocumented, ntdll, process handle, client_id]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtOpenProcess(
  PHANDLE            ProcessHandle,
  ACCESS_MASK        DesiredAccess,
  POBJECT_ATTRIBUTES ObjectAttributes,
  PCLIENT_ID         ClientId
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ProcessHandle | <span class="sal sal-out">[out]</span> | PHANDLE | The resulting handle is placed here (OUT) |
| DesiredAccess | <span class="sal sal-in">[in]</span> | ACCESS_MASK | The access rights requested — PROCESS_VM_READ etc. |
| ObjectAttributes | <span class="sal sal-in">[in]</span> | POBJECT_ATTRIBUTES | An OBJECT_ATTRIBUTES struct — it bundles the name (UNICODE_STRING), a root-directory handle, and attributes. For beginners: prepare it with InitializeObjectAttributes() |
| ClientId | <span class="sal sal-in">[in]</span> | PCLIENT_ID | UniqueProcess = PID; set UniqueThread = 0 for just the process |

## Values

**[dwDesiredAccess (PROCESS_*), Standard rights, OBJECT_ATTRIBUTES.Attributes Values →](/gwapi/en/api/ntopenprocess/values/)**

## Terms

### Handle details

A handle is a value Windows gives you — it is not the object itself. On this page —

- **`ProcessHandle`** — a process handle. Obtained from: OpenProcess / CreateProcessW (NtOpenProcess on the NT side). Access needed: only within the PROCESS_* access you requested — e.g. PROCESS_VM_READ for reading.
- **`ObjectAttributes`** — an object handle. Obtained from: the relevant create/open API. Access needed: only within the access requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE), even if the numeric value happens to match.
- Close it when done — normally CloseHandle; RegCloseKey for registry keys, CloseServiceHandle for services, closesocket for sockets. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `PHANDLE` | The address (pointer) of the variable that receives the handle. The API writes the new value there (OUT) |
| `ACCESS_MASK` | An integer made of bits saying what access you are requesting. Combine them with OR, e.g. PROCESS_VM_READ | PROCESS_QUERY_INFORMATION |
| `POBJECT_ATTRIBUTES` | The address of the struct that bundles an object name and attributes for NT APIs. Prepare it with InitializeObjectAttributes() |
| `NTSTATUS` | The status code returned by NT APIs. `0` = success (STATUS_SUCCESS); a negative value = error. It is not a Win32 error code |
| **Struct** | A layout that groups related data together. For example, PROCESS_INFORMATION contains a handle and a PID. Each field has its own meaning |
| **Access rights** | The permissions you request when you obtain a handle. You cannot do more than you asked for. Asking only for what you need makes success more likely |
| **PID** | Process ID — the number of each running program. You can see it in Task Manager |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0xC0000022 STATUS_ACCESS_DENIED | Insufficient access. It may be a protected process or need a privilege |
| 0xC000000D STATUS_INVALID_PARAMETER | One of the parameters is wrong |
| 0xC0000034 STATUS_OBJECT_NAME_NOT_FOUND | No process with that PID exists |

## Malicious usage

**Attacker view** — The NT version of OpenProcess — the same process-handle acquisition used for injection (T1055) and LSASS dumping (T1003.001), called directly to evade user-mode hooks (T1106 Native API). Direct-syscall variants follow the same path.

**Defender view** — The kernel still sees the handle being opened, so Sysmon Event 10 (ProcessAccess) shows the source, target, and GrantedAccess. ETW Threat Intelligence sees the same. Changing the API name therefore does not evade detection.

Defense — alert on Sysmon 10 for LSASS and other sensitive targets, and rely primarily on kernel telemetry.
