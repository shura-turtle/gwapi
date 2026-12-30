---
title: "PrivilegeCheck values"
api: "PrivilegeCheck"
slug_ref: "privilegecheck"
---

All the values used on this page are collected here — no need to look anywhere else.

## PRIVILEGE_SET struct layout

```c
typedef struct _PRIVILEGE_SET {
  DWORD               PrivilegeCount;  /* number of privileges in the list */
  DWORD               Control;         /* Control value below */
  LUID_AND_ATTRIBUTES Privilege[1];    /* privilege array (length follows the count) */
} PRIVILEGE_SET;

typedef struct _LUID_AND_ATTRIBUTES {
  LUID  Luid;        /* the privilege's LUID number */
  DWORD Attributes;  /* SE_PRIVILEGE_* values below */
} LUID_AND_ATTRIBUTES;
```

## Control value

| Value name | Number | Meaning |
|---|---|---|
| (0 — no flag set) | 0 | Having any one in the list is enough (OR in effect) |
| `PRIVILEGE_SET_ALL_NECESSARY` | 1 | All of them in the list must be present (AND in effect) |

## Attributes — all SE_PRIVILEGE_* values

| Name | Hex | Meaning |
|---|---|---|
| `SE_PRIVILEGE_ENABLED_BY_DEFAULT` | `0x00000001` | Privilege enabled by default |
| `SE_PRIVILEGE_ENABLED` | `0x00000002` | Currently enabled — only then does it work |
| `SE_PRIVILEGE_REMOVED` | `0x00000004` | Removed (used in AdjustTokenPrivileges) |
| `SE_PRIVILEGE_USED_FOR_ACCESS` | `0x80000000` | This privilege was actually used to obtain access (Windows records this after checking) |

## Access needed on the token handle

| Name | Hex | Meaning |
|---|---|---|
| `TOKEN_QUERY` | `0x0008` | Permission to read token information |
