---
name: NtOpenProcessToken
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Opens a process's token (its security credential) and gives you a handle. The NT function underneath OpenProcessToken."
why_use: "When you want to go through the NT layer. Only with a token can you adjust privileges or check who the process is."
related: [NtAdjustPrivilegesToken, NtQueryInformationToken, NtOpenProcess]
pitfalls:
  - "Documented alternative: OpenProcessToken — it is documented; normally just use that."
  - "The process handle must include PROCESS_QUERY_INFORMATION (or QUERY_LIMITED) access."
  - "For your own process you can open it with the NtCurrentProcess() pseudo-handle — no need to open a separate process handle."
  - "Close the token handle you get with NtClose/CloseHandle when done."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before use. ZwOpenProcessToken is the kernel-mode name and is identical in user mode (both point to the same stub in ntdll)."
keywords: [undocumented, ntdll, open process token, token]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtOpenProcessToken(
  HANDLE      ProcessHandle,
  ACCESS_MASK DesiredAccess,
  PHANDLE     TokenHandle
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ProcessHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the process (must include PROCESS_QUERY_INFORMATION) |
| DesiredAccess | <span class="sal sal-in">[in]</span> | ACCESS_MASK | Access requested on the token — see the values below |
| TokenHandle | <span class="sal sal-out">[out]</span> | PHANDLE | The handle of the opened token is placed here (OUT) |

## Values

**[DesiredAccess (TOKEN_*) Values →](/gwapi/en/api/ntopenprocesstoken/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the object itself — just a number saying 'use this one'. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `ACCESS_MASK` | An integer made of bits saying what access you are requesting. Combine them with OR (\\|) |
| `PHANDLE` | The address (pointer) of the variable that receives the handle. The API writes the new value there (OUT) |
| `NTSTATUS` | The status code returned by NT APIs. 0 = success (STATUS_SUCCESS); a negative value (0xC.../0x8...) = error. It is not a Win32 error code — test it with NT_SUCCESS(status) |
| `Token` | The security token of a process/thread — it says who it is and what privileges it has |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Opened |
| 0xC0000022 STATUS_ACCESS_DENIED | Insufficient process access / protected process |
| 0xC0000008 STATUS_INVALID_HANDLE | Wrong process handle |

## Example

```c
HANDLE hToken;
NTSTATUS st = NtOpenProcessToken(NtCurrentProcess(),
    TOKEN_ADJUST_PRIVILEGES | TOKEN_QUERY, &hToken);
```
