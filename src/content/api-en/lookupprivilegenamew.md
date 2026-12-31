---
name: LookupPrivilegeNameW
dll: advapi32.dll
header: winbase.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Looks up the name (SeDebugPrivilege, etc.) from a privilege's LUID
  number. Used when you want to show the privilege list in a token as
  human-readable names.
why_use: >-
  GetTokenInformation(TokenPrivileges) only gives LUID numbers. To know
  which privilege it is, convert it back to a name with this API.
  The reverse is LookupPrivilegeValueW (name → LUID).
related: [LookupPrivilegeValueW, AdjustTokenPrivileges, PrivilegeCheck]
pitfalls:
  - "If you do not know the buffer size, first call with cchName set to 0 — you get ERROR_INSUFFICIENT_BUFFER (122) and the required size back. Allocate a buffer of that size and call again."
  - "LUID values can differ from machine to machine (they can change per logon session). Do not hard-code the number in your code — always convert from the name."
  - "Passing NULL for lpSystemName searches the current machine."
keywords: [lookup privilege name, LUID, SeDebugPrivilege, privilege name, LookupPrivilegeName]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL LookupPrivilegeNameW(
  LPCWSTR lpSystemName,
  PLUID   lpLuid,
  LPWSTR  lpName,
  LPDWORD cchName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpSystemName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Which machine to search. `NULL` means the current machine |
| lpLuid | <span class="sal sal-in">[in]</span> | PLUID | Address of the LUID struct of the privilege to look up |
| lpName | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPWSTR | [out] Buffer the name will be written into |
| cchName | <span class="sal sal-inout">[in, out]</span> | LPDWORD | [in/out] On input the buffer size (in characters, not bytes); on output the name length (excluding the null) |

## Values

**[LUID struct, commonly used Se* privilege names Values →](/gwapi/en/api/lookupprivilegenamew/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (2 bytes per character). C = constant; read-only |
| `LPWSTR` | Address of a buffer a Unicode string will be written into |
| `PLUID` | Address of an LUID struct |
| `LPDWORD` | Address of a DWORD variable. Used to pass in / get back a size |
| `BOOL` | True/false value. `TRUE` = success, `FALSE` = failure |
| **Privilege** | A special right. Listed in the token; can be enabled or disabled |
| **NULL** | The value 0 meaning nothing provided |

## Return value

On success, `TRUE` and the name in lpName. If the buffer is too small, `FALSE` + `ERROR_INSUFFICIENT_BUFFER` (122) with the required size returned in cchName.

## Example

```c
LUID luid;
LookupPrivilegeValueW(NULL, L"SeDebugPrivilege", &luid);

WCHAR name[256];
DWORD cch = 256;
if (!LookupPrivilegeNameW(NULL, &luid, name, &cch)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
wprintf(L"%s (length %lu characters)\n", name, cch);
```
