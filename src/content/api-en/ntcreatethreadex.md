---
name: NtCreateThreadEx
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: Vista+
summary: >-
  The NT function underneath CreateRemoteThread. Can create a thread in your own process or in another process.
why_use: >-
  Used in injection research because it gives more control over flags/attributes than CreateRemoteThread. Normally just CreateThread / CreateRemoteThread.
related: [NtResumeThread, NtQueueApcThread]
pitfalls:
  - "Documented alternative: CreateRemoteThread."
  - "Before Vista there was only NtCreateThread (more complicated)."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — verify against the phnt headers before using. ZwCreateThreadEx is the kernel-mode name and is the same in user mode."
keywords: [undocumented, ntdll, create thread, injection]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtCreateThreadEx(
  PHANDLE            ThreadHandle,
  ACCESS_MASK        DesiredAccess,
  POBJECT_ATTRIBUTES ObjectAttributes,
  HANDLE             ProcessHandle,
  PVOID              StartRoutine,
  PVOID              Argument,
  ULONG              CreateFlags,
  SIZE_T             ZeroBits,
  SIZE_T             StackSize,
  SIZE_T             MaximumStackSize,
  PPS_ATTRIBUTE_LIST AttributeList
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ThreadHandle | <span class="sal sal-out">[out]</span> | PHANDLE | Handle of the thread you get back (OUT) |
| DesiredAccess | <span class="sal sal-in">[in]</span> | ACCESS_MASK | THREAD_ALL_ACCESS, etc. |
| ProcessHandle | <span class="sal sal-in">[in]</span> | HANDLE | Process to create the thread in |
| StartRoutine | <span class="sal sal-in">[in]</span> | PVOID | Address where the thread starts — must be inside the target process |
| Argument | <span class="sal sal-in">[in]</span> | PVOID | Argument to pass to the start routine |
| CreateFlags | <span class="sal sal-in">[in]</span> | ULONG | 0 = run immediately, THREAD_CREATE_FLAGS_CREATE_SUSPENDED (0x1) = keep suspended |
| StackSize / MaximumStackSize | <span class="sal sal-in">[in]</span> | SIZE_T | 0 means default |
| AttributeList | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PPS_ATTRIBUTE_LIST | Normally NULL |

## Values

**[dwCreationFlags, CreateFlags Values →](/gwapi/en/api/ntcreatethreadex/values/)**

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`ThreadHandle`** — handle of the thread. Where you get it: CreateThread / OpenThread (for NT, NtOpenThread). Required rights: only within the requested THREAD_* access.
- **`ProcessHandle`** — handle of the process. Where you get it: OpenProcess / CreateProcessW (for NT, NtOpenProcess). Required rights: only within the requested PROCESS_* access — e.g. PROCESS_VM_READ to read.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number matches, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `PHANDLE` | Address (pointer) of the variable the handle will be put into. The API writes the new number there (OUT) |
| `ACCESS_MASK` | An integer bundling bits for the rights you request. Combine with OR, e.g. PROCESS_VM_READ \| PROCESS_QUERY_INFORMATION |
| `HANDLE` | A handle given by Windows. Not the file/process itself — a number that says "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `PVOID` | An address (pointer) that can point to any type |
| `ULONG` | 32-bit unsigned integer. Used in NT APIs in place of DWORD |
| `SIZE_T` | A memory-size integer. 64-bit on 64-bit Windows — buffer sizes are passed with this |
| `NTSTATUS` | Status code returned by NT APIs. `0` = success (STATUS_SUCCESS); a negative number = error. Not the same as a Win32 error code |
| `POBJECT_ATTRIBUTES` | Address of the struct that bundles an object's name and attributes in NT APIs. Prepare it with InitializeObjectAttributes() |
| **Access rights** | The permissions you request when taking a handle. You cannot do more than you requested. Requesting only what you need makes success more likely |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0xC0000022 STATUS_ACCESS_DENIED | Insufficient access. May be a protected process / a privilege may be needed |
| 0xC0000008 STATUS_INVALID_HANDLE | Wrong handle / already closed |
| 0xC000000D STATUS_INVALID_PARAMETER | Some parameter is wrong |

## Malicious usage

**Attacker view** — As the NT-layer version of CreateRemoteThread, attackers call this directly to evade user-mode hooks (T1106 Native API). What it does is the same — open a new thread in another process and run injected code (T1055.001).

**Defender view** — Even though the API name changed, at kernel level it is the same, so it still appears in Sysmon Event 8 (CreateRemoteThread), and ETW Threat Intelligence sees it too. That is why defenders look at kernel telemetry rather than only the Win32 API name.

Defense — rely on kernel-level telemetry such as Sysmon 8 and ETW Threat Intelligence; do not decide based on a user-mode hook alone.
