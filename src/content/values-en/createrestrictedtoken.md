---
title: "CreateRestrictedToken values"
api: "CreateRestrictedToken"
slug_ref: "createrestrictedtoken"
---

All the values used on this page are collected here — no need to look elsewhere.

## Flags — all values

| Name | Hex | Meaning |
|---|---|---|
| `DISABLE_MAX_PRIVILEGE` | `0x00000001` | Removes almost all privileges (only SeChangeNotifyPrivilege remains) |
| `SANDBOX_INERT` | `0x00000002` | Marks the token sandbox-inert — AppLocker/software restriction policies no longer check this token |
| `LUA_TOKEN` | `0x00000004` | UAC limited-token style — makes the admin group deny-only and removes admin privileges |
| `WRITE_RESTRICTED` | `0x00000008` | The restricting SID check applies only to write access (reads are not restricted) |

Flags can be combined with `|`. For example, `DISABLE_MAX_PRIVILEGE | LUA_TOKEN` = `0x5`.

## SID_AND_ATTRIBUTES.Attributes — SE_GROUP_* values

Used in the Attributes field of the SidsToDisable / SidsToRestrict arrays.

| Name | Hex | Meaning |
|---|---|---|
| `SE_GROUP_MANDATORY` | `0x00000001` | This group cannot be disabled (always present) |
| `SE_GROUP_ENABLED_BY_DEFAULT` | `0x00000002` | Group enabled by default |
| `SE_GROUP_ENABLED` | `0x00000004` | Currently enabled — used in access checks |
| `SE_GROUP_OWNER` | `0x00000008` | Group that can own objects |
| `SE_GROUP_USE_FOR_DENY_ONLY` | `0x00000010` | Deny-only — usable only to deny, not to allow. Groups disabled via SidsToDisable end up in this form |
| `SE_GROUP_INTEGRITY` | `0x00000020` | Integrity level SID |
| `SE_GROUP_INTEGRITY_ENABLED` | `0x00000040` | Integrity SID is enabled |
| `SE_GROUP_RESOURCE` | `0x20000000` | Resource group (domain local group) |
| `SE_GROUP_LOGON_ID` | `0xC0000000` | Logon session SID |

## Access required on the original token

| Name | Hex | Meaning |
|---|---|---|
| `TOKEN_DUPLICATE` | `0x0002` | Permission to duplicate the token |
