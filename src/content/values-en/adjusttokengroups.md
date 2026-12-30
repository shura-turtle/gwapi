---
title: "AdjustTokenGroups Values"
api: "AdjustTokenGroups"
slug_ref: "adjusttokengroups"
---

All the values used on this page are collected here — no need to look elsewhere.

## TOKEN_GROUPS struct layout

```c
typedef struct _TOKEN_GROUPS {
  DWORD              GroupCount;  /* number of groups in the list */
  SID_AND_ATTRIBUTES Groups[1];   /* group array (grows with the count) */
} TOKEN_GROUPS;

typedef struct _SID_AND_ATTRIBUTES {
  PSID  Sid;         /* address of the group's SID */
  DWORD Attributes;  /* the SE_GROUP_* values below */
} SID_AND_ATTRIBUTES;
```

To disable a group, pass Attributes without `SE_GROUP_ENABLED` (set it to 0); to enable it, include `SE_GROUP_ENABLED`.

## Attributes — all SE_GROUP_* values

| Name | Hex | Meaning |
|---|---|---|
| `SE_GROUP_MANDATORY` | `0x00000001` | This group cannot be disabled (it must always be present) |
| `SE_GROUP_ENABLED_BY_DEFAULT` | `0x00000002` | Group that is enabled by default |
| `SE_GROUP_ENABLED` | `0x00000004` | Currently enabled — this group is used in access checks |
| `SE_GROUP_OWNER` | `0x00000008` | Group that can be the owner of an object |
| `SE_GROUP_USE_FOR_DENY_ONLY` | `0x00000010` | Deny-only — used only to deny, cannot be re-enabled |
| `SE_GROUP_INTEGRITY` | `0x00000020` | Integrity level SID |
| `SE_GROUP_INTEGRITY_ENABLED` | `0x00000040` | The integrity SID is enabled |
| `SE_GROUP_RESOURCE` | `0x20000000` | Resource group (domain local group) |
| `SE_GROUP_LOGON_ID` | `0xC0000000` | Logon session SID |

## Access required on the token handle

| Name | Hex | Meaning |
|---|---|---|
| `TOKEN_ADJUST_GROUPS` | `0x0040` | Permission to enable/disable groups |
| `TOKEN_QUERY` | `0x0008` | Permission to read token information (often needed to read the group list first) |
