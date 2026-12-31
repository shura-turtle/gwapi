---
name: TOKEN_PRIVILEGES
header: winnt.h (Windows.h)
summary: >-
  Struct listing privileges (SeDebugPrivilege, etc.) to enable/disable on a token.
related: [AdjustTokenPrivileges, LookupPrivilegeValueW, OpenProcessToken, GetTokenInformation]
last_updated: "2026-12-31"
---

Passed to AdjustTokenPrivileges. After PrivilegeCount comes a variable-length LUID_AND_ATTRIBUTES array.

## Definition

```c
typedef struct _TOKEN_PRIVILEGES {
  DWORD               PrivilegeCount;
  LUID_AND_ATTRIBUTES Privileges[ANYSIZE_ARRAY];
} TOKEN_PRIVILEGES;

typedef struct _LUID_AND_ATTRIBUTES {
  LUID  Luid;        // privilege ID (LookupPrivilegeValueW ကရ)
  DWORD Attributes;  // SE_PRIVILEGE_ENABLED (0x2) စသည်
} LUID_AND_ATTRIBUTES;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `PrivilegeCount` | DWORD | Number of entries in the Privileges array |
| `Privileges[].Luid` | LUID | Privilege ID — convert from name with LookupPrivilegeValueW |
| `Privileges[].Attributes` | DWORD | SE_PRIVILEGE_ENABLED (0x2) = enable, 0 = disable, SE_PRIVILEGE_REMOVED (0x4) |

## Pitfalls

- AdjustTokenPrivileges can return TRUE while some privileges fail — check GetLastError() for ERROR_NOT_ALL_ASSIGNED (1300).
- You cannot enable a privilege the token does not hold — check with GetTokenInformation first.
- Enabling SeDebugPrivilege is the start of injection/credential dumping — defenders watch it.
