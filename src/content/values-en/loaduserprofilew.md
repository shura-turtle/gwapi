---
title: "LoadUserProfileW values"
api: "LoadUserProfileW"
slug_ref: "loaduserprofilew"
---

All the values used on this page are collected here — no need to look anywhere else.

## PROFILEINFOW.dwFlags — PI_* flags

| Name | Hex | Meaning |
|---|---|---|
| `PI_NOUI` | `0x00000001` | Do not show profile error message dialogs. A service cannot show UI, so you should always include this |
| `PI_APPLYPOLICY` | `0x00000002` | For applying NT4-era policy. Not supported on modern Windows — do not use it |

## Profile types — PT_* flags (returned by GetProfileType)

These are not passed in dwFlags — GetProfileType reports the type of the loaded profile with these flags.

| Name | Hex | Meaning |
|---|---|---|
| `PT_TEMPORARY` | `0x00000001` | Temporary profile — deleted at logoff |
| `PT_ROAMING` | `0x00000002` | Roaming profile — a profile stored on a server |
| `PT_MANDATORY` | `0x00000004` | Mandatory profile — a preset profile the user cannot modify |

## Token access needed on hToken

| Name | Hex | Meaning |
|---|---|---|
| `TOKEN_DUPLICATE` | `0x0002` | Duplicate the token |
| `TOKEN_IMPERSONATE` | `0x0004` | Impersonate this user |
| `TOKEN_QUERY` | `0x0008` | Query token information |
