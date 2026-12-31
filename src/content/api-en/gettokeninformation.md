---
name: GetTokenInformation
dll: advapi32.dll
header: securitybaseapi.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Reads the information inside a token. Which user it is (SID), which groups
  it includes, what privileges it has, whether it's elevated (running as admin),
  and so on are asked with this API.
why_use: >-
  The answers to "am I admin", "do I have SeDebugPrivilege", and "whose token is this"
  are all here. Every program that inspects tokens uses it.
related: [OpenProcessToken, LookupAccountSidW, AdjustTokenPrivileges]
pitfalls:
  - "You can't know the buffer size in advance. Use the two-call pattern: call once with NULL/0 to ask the size needed, then allocate and call again."
  - "If the TokenInformationClass and the buffer struct type don't match, you'll read the information wrong. TokenUser needs TOKEN_USER, TokenPrivileges needs TOKEN_PRIVILEGES."
keywords: [token information, TokenUser, TokenElevation, SID, two-call, GetTokenInformation]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetTokenInformation(
  HANDLE                  TokenHandle,
  TOKEN_INFORMATION_CLASS TokenInformationClass,
  LPVOID                  TokenInformation,
  DWORD                   TokenInformationLength,
  PDWORD                  ReturnLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| TokenHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of a token opened with `TOKEN_QUERY` access |
| TokenInformationClass | <span class="sal sal-in">[in]</span> | TOKEN_INFORMATION_CLASS | What you want to ask. `TokenUser` = user SID, `TokenGroups` = group list, `TokenPrivileges` = privilege list, `TokenElevation` = running as admin? |
| TokenInformation | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | Buffer the answer goes into. Can be left `NULL` on the first call |
| TokenInformationLength | <span class="sal sal-in">[in]</span> | DWORD | Buffer size (bytes) |
| ReturnLength | <span class="sal sal-out">[out]</span> | PDWORD | Variable that receives the byte count actually needed / written |

## Values

**[TokenInformationClass Values →](/gwapi/en/api/gettokeninformation/values/)**

## Terms

### Handle details

A handle is a handle given by Windows — it is not the thing itself. On this page —

- **`TokenHandle`** — a token handle. Where you get it: OpenProcessToken / LogonUserW. Rights needed: must include `TOKEN_QUERY`.
- **Types can't be mixed** — giving a file handle where a process is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type won't work.
- Close it when you're done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the file/process itself — a number that says "I'll use this one". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `LPVOID` | An address (pointer) that can point to any type. Used where a data buffer is given |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `PDWORD` | The address of a DWORD variable — for the API to write the answer number there |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Buffer** | A place in memory that holds data temporarily. Its size has to be set in advance; if it isn't big enough the data gets cut off / overflows |
| **Token** | A bundle of a user's identity + rights. This decides who you're running as |
| **NULL** | The value 0, meaning nothing / not given. For a pointer, it points nowhere |

## Return value

`TRUE` on success. If the buffer is too small, `FALSE` with `ERROR_INSUFFICIENT_BUFFER` (122), and `ReturnLength` carries the size needed. That's why the two-call pattern: first call with `NULL, 0` to get the size, `malloc`, then the second, real call.

## Example

```c
HANDLE hToken;
OpenProcessToken(GetCurrentProcess(), TOKEN_QUERY, &hToken);

DWORD len = 0;
GetTokenInformation(hToken, TokenUser, NULL, 0, &len);  /* ask the size */
TOKEN_USER *user = malloc(len);
if (GetTokenInformation(hToken, TokenUser, user, len, &len)) {
    /* user->User.Sid is your SID */
}
free(user);
CloseHandle(hToken);
```

## Malicious usage

**Attacker view** — Used for Token Reconnaissance — an attacker first checks with this API which user, which privileges, and what integrity level a token has, then decides which token to steal and whether escalation is possible (related to T1134 Access Token Manipulation and T1033 System Owner/User Discovery). Malware also uses it to check whether it's admin or in a sandbox (often seen together with T1497 Virtualization/Sandbox Evasion).

**Defender view** — There is no log for this API alone, and normal programs use it a lot too. A process that keeps inspecting other processes' tokens only becomes visible by looking at EDR API telemetry together with Sysmon 10 (ProcessAccess).

Defense — there's no need to block this API; what matters is restricting admin accounts and turning on LSA Protection so the tokens themselves can't be stolen.
