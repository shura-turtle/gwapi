---
name: LookupAccountNameW
dll: advapi32.dll
header: winbase.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Converts a user / group name (for example "Administrator", "DOMAIN\\alice")
  into a <b>SID</b>. A SID is the unchanging ID number Windows gives each
  account (in S-1-5-21-... form). The name can change, but the SID does not.
why_use: >-
  Used when you need a SID from a name, to put into a file permission (ACL)
  or to compare against the SID in a token. The reverse is LookupAccountSidW.
related: [LookupAccountSidW, GetTokenInformation]
pitfalls:
  - "Neither the SID size nor the domain name size is known in advance — use the two-call pattern. Call first with size 0; when ERROR_INSUFFICIENT_BUFFER comes back, you get the required sizes."
  - "If the name is not found you get ERROR_NONE_MAPPED (1332). For a domain account it can be slow because it has to contact a domain controller."
keywords: [SID, account name, LookupAccountName, user, group]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL LookupAccountNameW(
  LPCWSTR       lpSystemName,
  LPCWSTR       lpAccountName,
  PSID          Sid,
  LPDWORD       cbSid,
  LPWSTR        ReferencedDomainName,
  LPDWORD       cchReferencedDomainName,
  PSID_NAME_USE peUse
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpSystemName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Which machine/domain to search. `NULL` for your own machine |
| lpAccountName | <span class="sal sal-in">[in]</span> | LPCWSTR | The name to look up, e.g. `L"Administrator"` or `L"MYDOMAIN\\alice"` |
| Sid | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PSID | Buffer the SID will be put into. `NULL` on the first call |
| cbSid | <span class="sal sal-inout">[in, out]</span> | LPDWORD | On input the buffer size, on output the required size |
| ReferencedDomainName | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPWSTR | Buffer that receives the name of the domain/computer the account belongs to |
| cchReferencedDomainName | <span class="sal sal-inout">[in, out]</span> | LPDWORD | Domain buffer size (in characters) |
| peUse | <span class="sal sal-out">[out]</span> | PSID_NAME_USE | Receives the account type — `SidTypeUser`, `SidTypeGroup`, `SidTypeWellKnownGroup`, etc. |

## Values

**[peUse Values →](/gwapi/en/api/lookupaccountnamew/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it, never changes it. The string must end with `\0` |
| `LPDWORD` | Address of a DWORD variable — so the API can write the answer number there |
| `LPWSTR` | Address of a buffer to hold a Unicode string. The API writes the string there — provide a large enough buffer in advance |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Buffer** | A memory area for temporarily holding data. Its size must be set in advance; if too small, data is cut off / overflows |
| **NULL** | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

`TRUE` on success. If a buffer is too small, `ERROR_INSUFFICIENT_BUFFER` (122) and the required sizes are returned. If the name does not exist, `ERROR_NONE_MAPPED` (1332).

## Example

```c
DWORD cbSid = 0, cchDomain = 0;
SID_NAME_USE use;
LookupAccountNameW(NULL, L"Administrator", NULL, &cbSid,
                   NULL, &cchDomain, &use);  /* ask for sizes */

PSID sid = malloc(cbSid);
LPWSTR domain = malloc(cchDomain * sizeof(WCHAR));
if (LookupAccountNameW(NULL, L"Administrator", sid, &cbSid,
                       domain, &cchDomain, &use)) {
    /* sid is ready to use; domain is the machine/domain name */
}
free(sid); free(domain);
```
