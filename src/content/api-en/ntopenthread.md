---
name: NtOpenThread
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: >-
  The NT version of OpenThread. It obtains a thread handle using a CLIENT_ID.
why_use: >-
  When you want to bypass Win32. Normally just use OpenThread.
related: [NtOpenProcess, NtClose]
pitfalls:
  - "Documented alternative: OpenThread."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before use. ZwOpenThread is the kernel-mode name and is identical in user mode."
keywords: [undocumented, ntdll, thread handle]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtOpenThread(
  PHANDLE            ThreadHandle,
  ACCESS_MASK        DesiredAccess,
  POBJECT_ATTRIBUTES ObjectAttributes,
  PCLIENT_ID         ClientId
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ThreadHandle | <span class="sal sal-out">[out]</span> | PHANDLE | The handle of the opened thread is placed here (OUT) |
| DesiredAccess | <span class="sal sal-in">[in]</span> | ACCESS_MASK | THREAD_* access rights |
| ObjectAttributes | <span class="sal sal-in">[in]</span> | POBJECT_ATTRIBUTES | An OBJECT_ATTRIBUTES struct — it bundles the name (UNICODE_STRING), a root-directory handle, and attributes. For beginners: prepare it with InitializeObjectAttributes() |
| ClientId | <span class="sal sal-in">[in]</span> | PCLIENT_ID | UniqueThread = TID |

## Values

**[dwDesiredAccess (THREAD_*), Standard rights, OBJECT_ATTRIBUTES.Attributes Values →](/gwapi/en/api/ntopenthread/values/)**

## Terms

### Handle details

A handle is a value Windows gives you — it is not the object itself. On this page —

- **`ThreadHandle`** — a thread handle. Obtained from: CreateThread / OpenThread (NtOpenThread on the NT side). Access needed: only within the THREAD_* access you requested.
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
| **TID** | Thread ID — the number of each thread |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0xC0000022 STATUS_ACCESS_DENIED | Insufficient access. It may be a protected process or need a privilege |
| 0xC0000034 STATUS_OBJECT_NAME_NOT_FOUND | That TID does not exist |
