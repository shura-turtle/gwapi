---
name: NtQueryInformationToken
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Queries token information — who it is (SID), groups, privileges, whether it is elevated, integrity level, etc. The NT function underneath GetTokenInformation."
why_use: "When you want to go through the NT layer. The info class decides what is asked."
related: [NtOpenProcessToken, NtAdjustPrivilegesToken]
pitfalls:
  - "Documented alternative: GetTokenInformation — it is documented; normally just use that."
  - "If the buffer is too small it returns STATUS_BUFFER_TOO_SMALL with the required size in ReturnLength — call again with that size (the two-step call pattern)."
  - "TOKEN_QUERY access is required."
  - "Querying TokenLinkedToken returns a handle — do not forget to close it."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before use. ZwQueryInformationToken is the kernel-mode name and is identical in user mode (both point to the same stub in ntdll)."
keywords: [undocumented, ntdll, query token, elevation, integrity, sid]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtQueryInformationToken(
  HANDLE                  TokenHandle,
  TOKEN_INFORMATION_CLASS TokenInformationClass,
  PVOID                   TokenInformation,
  ULONG                   TokenInformationLength,
  PULONG                  ReturnLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| TokenHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the token (must include TOKEN_QUERY) |
| TokenInformationClass | <span class="sal sal-in">[in]</span> | TOKEN_INFORMATION_CLASS | What to ask — see the values below |
| TokenInformation | <span class="sal sal-out">[out]</span> | PVOID | Buffer where the answer is placed — the struct differs by class |
| TokenInformationLength | <span class="sal sal-in">[in]</span> | ULONG | Buffer size (bytes) |
| ReturnLength | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PULONG | Writes back the size actually needed |

## Values

**[TokenInformationClass Values →](/gwapi/en/api/ntqueryinformationtoken/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the object itself — just a number saying 'use this one'. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `PVOID` | An address (pointer) that can point to any type |
| `ULONG` | A 32-bit unsigned integer. NT APIs use it where Win32 uses DWORD |
| `PULONG` | The address of a ULONG variable — where the result is written (OUT) |
| `NTSTATUS` | The status code returned by NT APIs. 0 = success (STATUS_SUCCESS); a negative value (0xC.../0x8...) = error. It is not a Win32 error code — test it with NT_SUCCESS(status) |
| `Token` | The security token of a process/thread — it says who it is and what privileges it has |
| `Buffer` | A memory area that temporarily holds data. Its size must be set in advance; if it is too small, STATUS_BUFFER_TOO_SMALL / INFO_LENGTH_MISMATCH is returned |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Answer received |
| 0xC0000023 STATUS_BUFFER_TOO_SMALL | Buffer too small — check ReturnLength and call again |
| 0xC0000003 STATUS_INVALID_INFO_CLASS | Invalid class |
| 0xC0000022 STATUS_ACCESS_DENIED | TOKEN_QUERY access is missing |

## Example

```c
// Checking elevated (whether running with admin rights)
TOKEN_ELEVATION elev;
ULONG len;
NTSTATUS st = NtQueryInformationToken(hToken, TokenElevation,
    &elev, sizeof(elev), &len);
BOOL isElevated = NT_SUCCESS(st) && elev.TokenIsElevated;
```
