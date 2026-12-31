---
name: LookupPrivilegeValueW
dll: advapi32.dll
header: winbase.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Converts a privilege name (for example "SeDebugPrivilege") into a number
  called a <b>LUID</b>. People remember names easily, but inside Windows
  each privilege is handled only by its LUID number.
why_use: >-
  AdjustTokenPrivileges does not accept a name, only a LUID. So every time
  you enable a privilege you must call this API first — the middle step
  of the chain.
related: [AdjustTokenPrivileges, OpenProcessToken]
pitfalls:
  - "A LUID may differ from machine to machine and from boot to boot. Do not hard-code it — look it up with this API on every run."
  - "A misspelled name gives ERROR_NO_SUCH_PRIVILEGE (1313). Using a macro like SE_DEBUG_NAME is safer."
keywords: [privilege, LUID, SeDebugPrivilege, LookupPrivilegeValue]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL LookupPrivilegeValueW(
  LPCWSTR lpSystemName,
  LPCWSTR lpName,
  PLUID   lpLuid
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpSystemName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Which machine to search. `NULL` for your own machine |
| lpName | <span class="sal sal-in">[in]</span> | LPCWSTR | Privilege name, e.g. `L"SeDebugPrivilege"` or the macro `SE_DEBUG_NAME` |
| lpLuid | <span class="sal sal-out">[out]</span> | PLUID | Address of the variable the LUID will be put into |

## Values

**[Privilege names Values →](/gwapi/en/api/lookupprivilegevaluew/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it, never changes it. The string must end with `\0` |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **NULL** | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

`TRUE` on success; if the name does not exist, `FALSE` with `ERROR_NO_SUCH_PRIVILEGE` (1313).

## Example

```c
LUID luid;
if (!LookupPrivilegeValueW(NULL, SE_DEBUG_NAME, &luid)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
/* put luid into TOKEN_PRIVILEGES and call AdjustTokenPrivileges */
```


## Malicious usage

**Attacker view** — This API converts a privilege name into a LUID number and is always the preparatory step before calling AdjustTokenPrivileges. In principle, an attacker looks up a name like "SeDebugPrivilege" with this API and then continues the chain that enables the privilege (T1134, seen together with credential access T1003.001 reading LSASS). So in malware analysis, seeing this API together with AdjustTokenPrivileges can be taken as a privilege escalation attempt.

**Defender view** — There is no direct log. Watch the downstream effects: Security 4672 (Special Logon), 4673/4674, and Sysmon 10 (LSASS ProcessAccess).

Defense — remove dangerous privileges such as SeDebugPrivilege and SeBackupPrivilege from non-admin accounts, and enable LSA Protection.
