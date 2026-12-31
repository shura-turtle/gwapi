---
name: DuplicateTokenEx
dll: advapi32.dll
header: securitybaseapi.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Copies a token and can also change its type. A token has
  two types — a <b>primary token</b> (for starting a process) and an
  <b>impersonation token</b> (for a thread to pose). To convert from one
  to the other, you use this API.
why_use: >-
  The most common use is converting an impersonation token into a primary
  token and starting a process as that user with CreateProcessAsUserW. Or
  copying a token and modifying the copy so the original token's
  privileges are not affected.
related: [CreateProcessAsUserW, ImpersonateLoggedOnUser, OpenProcessToken]
pitfalls:
  - "If the impersonation level is set lower than SecurityImpersonation (Identification/Anonymous), you cannot start a process and cannot get file access either. Normally SecurityImpersonation is used."
  - "The original token must have TOKEN_DUPLICATE access. Without it you get ERROR_ACCESS_DENIED."
keywords: [duplicate token, primary token, impersonation token, DuplicateTokenEx]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL DuplicateTokenEx(
  HANDLE                       hExistingToken,
  DWORD                        dwDesiredAccess,
  LPSECURITY_ATTRIBUTES        lpTokenAttributes,
  SECURITY_IMPERSONATION_LEVEL ImpersonationLevel,
  TOKEN_TYPE                   TokenType,
  PHANDLE                      phNewToken
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hExistingToken | <span class="sal sal-in">[in]</span> | HANDLE | The original token to copy (needs `TOKEN_DUPLICATE` access) |
| dwDesiredAccess | <span class="sal sal-in">[in]</span> | DWORD | Access rights for the new token. With 0, you get the same access as the original token |
| lpTokenAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPSECURITY_ATTRIBUTES | Security descriptor / whether to inherit. Normally `NULL` |
| ImpersonationLevel | <span class="sal sal-in">[in]</span> | SECURITY_IMPERSONATION_LEVEL | How much posing to allow. Normally `SecurityImpersonation` |
| TokenType | <span class="sal sal-in">[in]</span> | TOKEN_TYPE | `TokenPrimary` (for starting a process) or `TokenImpersonation` (for a thread to pose) |
| phNewToken | <span class="sal sal-out">[out]</span> | PHANDLE | The variable the new token handle is returned in |

## Values

**[TokenType / ImpersonationLevel, dwDesiredAccess (TOKEN_*) Values →](/gwapi/en/api/duplicatetokenex/values/)**

## Terms

### Handle details

A handle is a handle given out by Windows — it is not the object itself. On this page —

- **`hExistingToken`** — a token handle. Where you get it: OpenProcessToken / LogonUserW. Access needed: must include `TOKEN_DUPLICATE`.
- **`phNewToken`** — a token handle. Where you get it: OpenProcessToken / LogonUserW. Access needed: only within the requested access, such as TOKEN_QUERY / TOKEN_DUPLICATE.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number is the same, a different type will not work.
- Close it when you are done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given out by Windows. Not the file/process itself — a number that says "I will use this thing". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPSECURITY_ATTRIBUTES` | The address of a struct gathering the security settings and whether the handle is passed on to child processes. Normally just giving `NULL` is fine |
| `PHANDLE` | The address (pointer) of the variable to put the handle in. The API writes the new number there (OUT) |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Access rights** | The permissions you request when taking a handle. You cannot do more than you requested. Requesting only what you need makes success more likely |
| **Token** | A thing gathering a user's identity + rights. It decides who you are running as |
| **NULL** | The value 0, meaning nothing / not provided. For a pointer, it points nowhere |

## Return value

On success `TRUE`, on failure `FALSE`. With insufficient access, `ERROR_ACCESS_DENIED` (5).

## Example

```c
HANDLE hPrimary;
if (!DuplicateTokenEx(hImpersonationToken, TOKEN_ALL_ACCESS, NULL,
                      SecurityImpersonation, TokenPrimary, &hPrimary)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
/* now CreateProcessAsUserW can be called with hPrimary */
CloseHandle(hPrimary);
```


## Malicious usage

**Attacker view** — It is the fuller version of DuplicateToken and is used in Token Impersonation/Theft (T1134.001) and in opening a new process with a token (T1134.002 Create Process with Token). In principle, an attacker can convert a stolen token into a primary token and open a new process at that user's level — such as getting a shell as SYSTEM.

**Defender view** — Check Security 4624 (Logon Type 9/2), 4672 (Special Logon), and 4688 (Process Creation — look at whether the parent process and user match). In Sysmon Event ID 1 (ProcessCreate), processes whose User field differs from the parent's are suspicious.

Defense — Keep SeImpersonatePrivilege / SeAssignPrimaryTokenPrivilege only on the service accounts that need them, restrict admin account use, and enable LSA Protection.
