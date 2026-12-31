---
name: SetTokenInformation
dll: advapi32.dll
header: securitybaseapi.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Modifies one piece of information in a token. What to modify is
  chosen with the TOKEN_INFORMATION_CLASS enum — for example,
  changing the session ID or the integrity level.
why_use: >-
  Used when a service changes a token's session ID to open a process in a user session,
  and to lower the integrity level for a sandbox.
  GetTokenInformation reads; this writes.
related: [GetTokenInformation, DuplicateTokenEx, CreateRestrictedToken]
pitfalls:
  - "Not all enum values can be set — most are read-only (for GetTokenInformation). The settable ones are marked in the table below."
  - "Changing TokenSessionId requires SeTcbPrivilege (SYSTEM). Even a normal admin cannot do it."
  - "The token handle needs access such as TOKEN_ADJUST_DEFAULT / TOKEN_ADJUST_SESSIONID, depending on what is being modified."
keywords: [set token information, modify token, session id, integrity level, SetTokenInformation]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetTokenInformation(
  HANDLE                  TokenHandle,
  TOKEN_INFORMATION_CLASS TokenInformationClass,
  LPVOID                  TokenInformation,
  DWORD                   TokenInformationLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| TokenHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the token to modify |
| TokenInformationClass | <span class="sal sal-in">[in]</span> | TOKEN_INFORMATION_CLASS | What to modify — one from the enum table below |
| TokenInformation | <span class="sal sal-in">[in]</span> | LPVOID | Address of the buffer/struct holding the new value. Its form depends on the class |
| TokenInformationLength | <span class="sal sal-in">[in]</span> | DWORD | Size of that buffer (bytes) |

## Values

**[Full TOKEN_INFORMATION_CLASS enum, token handle access, TokenType, TokenElevationType Values →](/gwapi/en/api/settokeninformation/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the token itself. The required rights depend on the class being modified (table above). CloseHandle when done. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `LPVOID` | An address that can point to any type. Points to the buffer holding the new value |
| `DWORD` | 32-bit unsigned integer. Used for sizes/flags |
| `BOOL` | True/false value. `TRUE` = success, `FALSE` = failure |
| **SID** | Security ID — the unchanging number of each user/group (e.g. S-1-5-32-544 = Administrators) |
| **Integrity level** | A token's trust level (Low < Medium < High < System). A lower one cannot touch a higher one |
| **Session ID** | Logon session number. Services are session 0; the user desktop is session 1 and above |

## Return value

On success `TRUE`. On failure `FALSE` — most commonly missing privilege (`ERROR_PRIVILEGE_NOT_HELD` 1314), insufficient access (`ERROR_ACCESS_DENIED` 5), or passing a class that cannot be set (`ERROR_INVALID_PARAMETER` 87).

## Example

```c
/* change the token's session ID to the user session (1) — SYSTEM required */
DWORD sessionId = 1;
if (!SetTokenInformation(hToken, TokenSessionId,
                         &sessionId, sizeof(sessionId))) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
```


## Malicious usage

**Attacker view** — In Access Token Manipulation (T1134), it is used to change a token's information. In principle, an attacker changes a token's session ID to enter another session, tries to raise the integrity level (related to T1134.001), or prepares a token to launch a process as another user. Some UAC bypass methods also include a token-modification step (T1548.002 Bypass User Account Control).

**Defender view** — There is no direct log. Watch the consequences: Security 4672 (Special Logon), 4624, and processes in Sysmon 1 whose integrity level / user do not match. EDR API telemetry can also record this call.

Defense — keep UAC at its highest level, restrict admin accounts, and keep dangerous privileges such as SeTcbPrivilege only on SYSTEM.
