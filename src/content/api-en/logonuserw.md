---
name: LogonUserW
dll: advapi32.dll
header: winbase.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Logs on to Windows with a username + password and gets that user's
  <b>primary token</b>. This is both how you check whether a password is
  correct and how you get a token to start a process as another user or
  impersonate them.
why_use: >-
  Used when a service needs to work under a specific account, a program
  needs to verify a password, or you want to run a program as another user.
related: [ImpersonateLoggedOnUser, CreateProcessAsUserW, DuplicateTokenEx]
pitfalls:
  - "Pick the wrong logon type and you get a token you cannot use the way you need. For example, a LOGON32_LOGON_NETWORK token can impersonate, but cannot go on to access network resources as that user (it carries no credentials)."
  - "For a local account, set the domain to '.' or the machine name. For a domain account, enter the real domain name."
  - "Do not keep the password in memory for long — wipe it with SecureZeroMemory after use."
keywords: [logon, LogonUser, password, primary token, LOGON32]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL LogonUserW(
  LPCWSTR lpszUsername,
  LPCWSTR lpszDomain,
  LPCWSTR lpszPassword,
  DWORD   dwLogonType,
  DWORD   dwLogonProvider,
  PHANDLE phToken
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpszUsername | <span class="sal sal-in">[in]</span> | LPCWSTR | User name. If it is in UPN form (`alice@example.com`), the domain must be `NULL` |
| lpszDomain | <span class="sal sal-in">[in]</span> | LPCWSTR | Domain name. For a local account, `L"."` |
| lpszPassword | <span class="sal sal-in">[in]</span> | LPCWSTR | The password text |
| dwLogonType | <span class="sal sal-in">[in]</span> | DWORD | The logon type — see below |
| dwLogonProvider | <span class="sal sal-in">[in]</span> | DWORD | Normally `LOGON32_PROVIDER_DEFAULT` |
| phToken | <span class="sal sal-out">[out]</span> | PHANDLE | Variable that receives the primary token handle |

The main logon types:

| Type | Meaning |
|---|---|
| `LOGON32_LOGON_INTERACTIVE` | Logon as if a person sat down and used the machine. Good for starting a program on the desktop, but slow because credentials are cached |
| `LOGON32_LOGON_NETWORK` | As if coming in over the network. Fast, best for checking a password. But the token carries no credentials, so it cannot go on to other network resources |
| `LOGON32_LOGON_BATCH` | For running in the background like a scheduled task. No interactive desktop needed |
| `LOGON32_LOGON_SERVICE` | For running as a service account |

## Values

**[dwLogonType, dwLogonProvider Values →](/gwapi/en/api/logonuserw/values/)**

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`phToken`** — handle to the token. Where you get it: OpenProcessToken / LogonUserW. Required rights: only within the requested access such as TOKEN_QUERY / TOKEN_DUPLICATE.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number matches, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it, never changes it. The string must end with `\0` |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `PHANDLE` | Address (pointer) of the variable the handle will be put into. The API writes the new number there (OUT) |
| `HANDLE` | A handle given by Windows. Not the file/process itself — a number that says "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Token** | A bundle of a user's identity + rights. It decides who you are running as |
| **NULL** | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

On success you get `TRUE` and a token handle (call `CloseHandle` after use). A wrong password gives `ERROR_LOGON_FAILURE` (1326); a locked account gives `ERROR_ACCOUNT_LOCKED_OUT` (1909).

## Example

```c
HANDLE hToken;
if (!LogonUserW(L"alice", L".", L"password",
                LOGON32_LOGON_INTERACTIVE,
                LOGON32_PROVIDER_DEFAULT, &hToken)) {
    printf("logon fail: %lu\n", GetLastError());
    return 1;
}
/* hToken is a primary token — continue with ImpersonateLoggedOnUser
   or CreateProcessAsUserW */
CloseHandle(hToken);
```


## Malicious usage

**Attacker view** — Related to Credential Access / Valid Accounts (T1078). In principle, an attacker tests a stolen username/password with this API, obtains a token, and then acts impersonating that user. Password spraying / brute force tools (T1110) also use this API to check whether credentials are correct.

**Defender view** — Look at Security Event ID 4624 (successful logon) and 4625 (failed logon) — many 4625 events in a short time may indicate brute force. Logon Types 2/8/9 and logons at unusual times are also suspicious. If 4672 (Special Logon) appears alongside, it is an admin account.

Defense — use strong passwords and enable MFA, set an account lockout policy, and alert when many 4625 events appear.
