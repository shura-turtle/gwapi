---
name: RtlCreateUserThread
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Creates a new thread — in your own process or in another process. The helper ntdll uses underneath CreateThread/CreateRemoteThread."
why_use: "Seen in injection/tools because it can work in cases where CreateRemoteThread tends to fail when the session differs. For a normal program, just CreateThread."
related: [NtCreateThreadEx, RtlExitUserThread, NtOpenProcess]
pitfalls:
  - "Documented alternative: CreateThread (own process) / CreateRemoteThread (another process) — documented; normally just those."
  - "StartAddress must be an address inside the target process — passing a function address from your own process crashes (unless the DLL base happens to be the same)."
  - "MaximumStackSize/CommittedStackSize are direct SIZE_T values in phnt (not pointers) — some old prototypes wrongly write PULONG. Passing 0 gives the default."
  - "The thread handle you get must be closed. With CreateSuspended=TRUE, start it again with NtResumeThread."
  - "Undocumented: not officially guaranteed by Microsoft (some Rtl* functions are partially in winternl.h). There is no Zw* counterpart — this is not a syscall, just a user-mode helper in ntdll. Check the signature/struct against phnt."
keywords: [undocumented, ntdll, rtl, create user thread, remote thread]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS RtlCreateUserThread(
  HANDLE                      ProcessHandle,
  PSECURITY_DESCRIPTOR        ThreadSecurityDescriptor,
  BOOLEAN                     CreateSuspended,
  ULONG                       ZeroBits,
  SIZE_T                      MaximumStackSize,
  SIZE_T                      CommittedStackSize,
  PUSER_THREAD_START_ROUTINE  StartAddress,
  PVOID                       Parameter,
  PHANDLE                     ThreadHandle,
  PCLIENT_ID                  ClientId
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ProcessHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the process to create the thread in (needs access such as PROCESS_CREATE_THREAD) |
| ThreadSecurityDescriptor | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PSECURITY_DESCRIPTOR | Security descriptor, usually NULL |
| CreateSuspended | <span class="sal sal-in">[in]</span> | BOOLEAN | If TRUE, create it in a suspended state |
| ZeroBits | <span class="sal sal-in">[in]</span> | ULONG | Stack address restriction, usually 0 |
| MaximumStackSize | <span class="sal sal-in">[in]</span> | SIZE_T | Maximum stack size, 0 = default |
| CommittedStackSize | <span class="sal sal-in">[in]</span> | SIZE_T | Initial committed stack size, 0 = default |
| StartAddress | <span class="sal sal-in">[in]</span> | PUSER_THREAD_START_ROUTINE | Address of the function where the thread starts (inside the target process) |
| Parameter | <span class="sal sal-in">[in]</span> | PVOID | Parameter to pass to the start function |
| ThreadHandle | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PHANDLE | The created thread's handle is put in here (OUT); NULL if not needed |
| ClientId | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PCLIENT_ID | Writes back the process/thread IDs; NULL if not needed |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### CreateSuspended

| Name | Hex | Meaning |
|---|---|---|
| `FALSE` | `0` | Starts immediately |
| `TRUE` | `1` | Suspended — start it with NtResumeThread |

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the object itself — a number that says "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `BOOLEAN` | 1-byte yes/no. Not the same as Win32 BOOL (4-byte) — TRUE=1, FALSE=0 |
| `ULONG` | 32-bit unsigned integer. Used in NT APIs in place of DWORD |
| `SIZE_T` | Memory size integer. 64-bit on 64-bit Windows |
| `PVOID` | An address (pointer) that can point to any type |
| `PHANDLE` | Address (pointer) of a variable to put a handle in. The API writes the new number there (OUT) |
| `NTSTATUS` | Status code returned by NT APIs. 0 = success (STATUS_SUCCESS), a negative number (0xC.../0x8...) = error. Not the same as a Win32 error code — check with NT_SUCCESS(status) |
| `Struct` | A template grouping related data together. Each field has its own meaning |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Thread created |
| 0xC0000022 STATUS_ACCESS_DENIED | Not enough process access / protected process |
| 0xC000000D STATUS_INVALID_PARAMETER | Invalid parameter |

## Example

```c
HANDLE hThread;
NTSTATUS st = RtlCreateUserThread(NtCurrentProcess(), NULL,
    FALSE, 0, 0, 0, MyThreadProc, myParam, &hThread, NULL);
if (NT_SUCCESS(st)) {
    NtWaitForSingleObject(hThread, FALSE, NULL);
    NtClose(hThread);
}
```

## Malicious usage

**Attacker view** — A lower-level thread-creation path inside ntdll — injectors that want to avoid CreateRemoteThread / NtCreateThreadEx use it (T1106 Native API, T1055.001). The result is the same: a new thread appears in the target process and starts from injected code.

**Defender view** — Because the kernel still sees the thread creation, it shows up in Sysmon Event 8 and ETW Threat Intelligence. StartAddress being in private executable memory, and an unusual source-target pair, are the main signals.

Defense — monitor thread creation from kernel telemetry (Sysmon 8 / ETW-TI) and do not rely on the API name.
