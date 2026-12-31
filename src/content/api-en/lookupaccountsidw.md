---
name: LookupAccountSidW
dll: advapi32.dll
header: winbase.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Looks up the user / group name from a SID. SIDs from a token or a file
  owner are just numbers — if you want a human-readable name, convert it
  with this API.
why_use: >-
  Used to convert a SID to a name when you want to show "who owns this
  file" or "whose token is this". The reverse of LookupAccountNameW.
related: [LookupAccountNameW, GetTokenInformation]
pitfalls:
  - "If the account has been deleted, only the SID remains and there is no name — you get ERROR_NONE_MAPPED (1332). This happens normally; handle it."
  - "Neither the name nor the domain buffer size is known in advance, so use the two-call pattern."
keywords: [SID, account name, LookupAccountSid, owner]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL LookupAccountSidW(
  LPCWSTR       lpSystemName,
  PSID          Sid,
  LPWSTR        Name,
  LPDWORD       cchName,
  LPWSTR        ReferencedDomainName,
  LPDWORD       cchReferencedDomainName,
  PSID_NAME_USE peUse
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpSystemName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Which machine/domain to search. `NULL` for your own machine |
| Sid | <span class="sal sal-in">[in]</span> | PSID | The SID whose name you want (e.g. the `TokenUser` SID from a token) |
| Name | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPWSTR | Buffer that receives the account name |
| cchName | <span class="sal sal-inout">[in, out]</span> | LPDWORD | On input the buffer size (characters), on output the required size |
| ReferencedDomainName | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPWSTR | Buffer that receives the domain/computer name |
| cchReferencedDomainName | <span class="sal sal-inout">[in, out]</span> | LPDWORD | Domain buffer size (characters) |
| peUse | <span class="sal sal-out">[out]</span> | PSID_NAME_USE | Receives the type, such as `SidTypeUser` / `SidTypeGroup` |

## Values

**[peUse Values →](/gwapi/en/api/lookupaccountsidw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it, never changes it. The string must end with `\0` |
| `LPWSTR` | Address of a buffer to hold a Unicode string. The API writes the string there — provide a large enough buffer in advance |
| `LPDWORD` | Address of a DWORD variable — so the API can write the answer number there |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Buffer** | A memory area for temporarily holding data. Its size must be set in advance; if too small, data is cut off / overflows |
| **Token** | A bundle of a user's identity + rights. It decides who you are running as |
| **NULL** | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

`TRUE` on success. If a buffer is too small, `ERROR_INSUFFICIENT_BUFFER` (122); if no account matches the SID anymore, `ERROR_NONE_MAPPED` (1332).

## Example

```c
/* suppose sid came from GetTokenInformation(TokenUser) */
DWORD cchName = 0, cchDomain = 0;
SID_NAME_USE use;
LookupAccountSidW(NULL, sid, NULL, &cchName,
                  NULL, &cchDomain, &use);  /* ask for sizes */

LPWSTR name = malloc(cchName * sizeof(WCHAR));
LPWSTR domain = malloc(cchDomain * sizeof(WCHAR));
if (LookupAccountSidW(NULL, sid, name, &cchName,
                      domain, &cchDomain, &use))
    wprintf(L"%s\\%s\n", domain, name);
free(name); free(domain);
```
