---
title: "UnloadUserProfile Values"
api: "UnloadUserProfile"
slug_ref: "unloaduserprofile"
---

All the values used on this page are collected here — no need to look elsewhere.

## Token access needed on hToken

| Name | Hex | Meaning |
|---|---|---|
| `TOKEN_DUPLICATE` | `0x0002` | Permission to duplicate the token |
| `TOKEN_IMPERSONATE` | `0x0004` | Permission to impersonate this user |
| `TOKEN_QUERY` | `0x0008` | Permission to query token information |

## Profile types — PT_* flags (returned by GetProfileType)

If you want to know the profile type before unloading, GetProfileType returns these flags.

| Name | Hex | Meaning |
|---|---|---|
| `PT_TEMPORARY` | `0x00000001` | Temporary profile — deleted on unload/logoff |
| `PT_ROAMING` | `0x00000002` | Roaming profile — synced back to the server on unload |
| `PT_MANDATORY` | `0x00000004` | Mandatory profile — changes are not saved |
