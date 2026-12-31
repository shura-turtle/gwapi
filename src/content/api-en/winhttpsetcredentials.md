---
name: WinHttpSetCredentials
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Supplies username/password for server or proxy authentication.
why_use: >-
  After a 401 (server) / 407 (proxy) challenge, set credentials and resend the request.
related: [WinHttpQueryHeaders, WinHttpSendRequest]
pitfalls:
  - "With Basic auth the password is only base64 — readable in transit without HTTPS."
  - "Pick a scheme the server accepts — a mismatch just fails auth again."
keywords: [winhttp, auth, password, "401", "407"]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpSetCredentials(
  HINTERNET hRequest,
  DWORD     AuthTargets,
  DWORD     AuthScheme,
  LPCWSTR   pwszUserName,
  LPCWSTR   pwszPassword,
  LPVOID    pAuthParams
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hRequest | <span class="sal sal-in">[in]</span> | HINTERNET | Request handle |
| AuthTargets | <span class="sal sal-in">[in]</span> | DWORD | Who it is for — `WINHTTP_AUTH_TARGET_SERVER` or `WINHTTP_AUTH_TARGET_PROXY` |
| AuthScheme | <span class="sal sal-in">[in]</span> | DWORD | Auth scheme — `WINHTTP_AUTH_SCHEME_BASIC` / `NTLM` / `DIGEST` / `NEGOTIATE`, etc. See the Values page |
| pwszUserName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Username string. Optional — NULL to use default credentials |
| pwszPassword | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Password string. Optional — NULL for default / no password |
| pAuthParams | <span class="sal sal-reserved">[reserved]</span> | LPVOID | Always NULL (reserved) |

## Values

**[AuthTargets, AuthScheme Values →](/gwapi/en/api/winhttpsetcredentials/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HINTERNET` | Handle of a WinHTTP session/connection/request. Close it with WinHttpCloseHandle |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPVOID` | A pointer to any type. Used to pass a data buffer |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
WinHttpSetCredentials(req, WINHTTP_AUTH_TARGET_SERVER,
    WINHTTP_AUTH_SCHEME_BASIC, L"user", L"pass", NULL);
```

## Malicious usage

**Attacker view** — **Technique — Valid Accounts / credential use (MITRE ATT&CK T1078).** Stolen credentials can be supplied here to reach internal servers/proxies. NTLM/Negotiate also relates to hash relay.

**Defender view** — Many failed auth challenges from an unusual process; NTLM auth to unknown servers.

Defense — disable Basic auth, use MFA/SSO, restrict outbound NTLM.
