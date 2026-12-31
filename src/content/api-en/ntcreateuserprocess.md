---
name: NtCreateUserProcess
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: Vista+
summary: >-
  The real NT function underneath CreateProcessW. Creates the process + first thread in one go. With its many parameters, one of the most complicated NT APIs.
why_use: >-
  Used when you want detailed control over process creation (attribute list, parent spoofing research). Normally just CreateProcessW.
related: [NtTerminateProcess, NtCreateThreadEx]
pitfalls:
  - "Documented alternative: CreateProcessW / CreateProcessAsUserW."
  - "Did not exist before Vista. Struct layouts can change between versions — verify against the phnt headers."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — verify against the phnt headers before using. ZwCreateUserProcess is the kernel-mode name and is the same in user mode."
keywords: [undocumented, ntdll, create process, ps_attribute_list]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtCreateUserProcess(
  PHANDLE                    ProcessHandle,
  PHANDLE                    ThreadHandle,
  ACCESS_MASK                ProcessDesiredAccess,
  ACCESS_MASK                ThreadDesiredAccess,
  POBJECT_ATTRIBUTES         ProcessObjectAttributes,
  POBJECT_ATTRIBUTES         ThreadObjectAttributes,
  ULONG                      ProcessFlags,
  ULONG                      ThreadFlags,
  PRTL_USER_PROCESS_PARAMETERS ProcessParameters,
  PPS_CREATE_INFO            CreateInfo,
  PPS_ATTRIBUTE_LIST         AttributeList
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ProcessHandle / ThreadHandle | <span class="sal sal-out">[out]</span> | PHANDLE | Handles of the process/thread you get back (OUT) |
| ProcessDesiredAccess / ThreadDesiredAccess | <span class="sal sal-in">[in]</span> | ACCESS_MASK | Requested access |
| ProcessFlags / ThreadFlags | <span class="sal sal-in">[in]</span> | ULONG | PROCESS_CREATE_FLAGS_* / THREAD_CREATE_FLAGS_* |
| ProcessParameters | <span class="sal sal-in">[in]</span> | PRTL_USER_PROCESS_PARAMETERS | Startup information such as image path, command line, environment, window title |
| CreateInfo | <span class="sal sal-inout">[in, out]</span> | PPS_CREATE_INFO | Reports back step-by-step creation information |
| AttributeList | <span class="sal sal-in">[in]</span> | PPS_ATTRIBUTE_LIST | Attributes such as parent process, handle list |

## Values

**[Main ProcessFlags / ThreadFlags Values →](/gwapi/en/api/ntcreateuserprocess/values/)**

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`ProcessHandle / ThreadHandle`** — handle of the process. Where you get it: OpenProcess / CreateProcessW (for NT, NtOpenProcess). Required rights: only within the requested PROCESS_* access — e.g. PROCESS_VM_READ to read.
- **`AttributeList`** — handle of the object. Where you get it: the matching create/open API. Required rights: only within the rights requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number matches, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `PHANDLE` | Address (pointer) of the variable the handle will be put into. The API writes the new number there (OUT) |
| `ACCESS_MASK` | An integer bundling bits for the rights you request. Combine with OR, e.g. PROCESS_VM_READ \| PROCESS_QUERY_INFORMATION |
| `ULONG` | 32-bit unsigned integer. Used in NT APIs in place of DWORD |
| `NTSTATUS` | Status code returned by NT APIs. `0` = success (STATUS_SUCCESS); a negative number = error. Not the same as a Win32 error code |
| `POBJECT_ATTRIBUTES` | Address of the struct that bundles an object's name and attributes in NT APIs. Prepare it with InitializeObjectAttributes() |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0xC0000022 STATUS_ACCESS_DENIED | Insufficient access. May be a protected process / a privilege may be needed |
| 0xC000000D STATUS_INVALID_PARAMETER | Some parameter is wrong |
| 0xC0000034 STATUS_OBJECT_NAME_NOT_FOUND | Image file not found |
