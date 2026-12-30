---
title: "CheckTokenMembership Values"
api: "CheckTokenMembership"
slug_ref: "checktokenmembership"
---

All the values used on this page are collected here — no need to look elsewhere.

## Commonly used well-known SIDs

The type numbers and SID string forms used when building one with CreateWellKnownSid.

| WELL_KNOWN_SID_TYPE | Number | SID string | Meaning |
|---|---|---|---|
| `WinWorldSid` | 1 | `S-1-1-0` | Everyone — all users |
| `WinLocalSystemSid` | 22 | `S-1-5-18` | SYSTEM account |
| `WinBuiltinAdministratorsSid` | 26 | `S-1-5-32-544` | Administrators group (use this to check for admin) |
| `WinBuiltinUsersSid` | 27 | `S-1-5-32-545` | Users group |
| `WinBuiltinGuestsSid` | 28 | `S-1-5-32-546` | Guests group |
| `WinAccountAdministratorSid` | 43 | `S-1-5-21-...-500` | Built-in Administrator account (RID 500) |
| `WinAccountGuestSid` | 44 | `S-1-5-21-...-501` | Built-in Guest account (RID 501) |
| `WinLocalServiceSid` | 23 | `S-1-5-19` | LOCAL SERVICE account |
| `WinNetworkServiceSid` | 24 | `S-1-5-20` | NETWORK SERVICE account |
| `WinAuthenticatedUserSid` | 17 | `S-1-5-11` | Every user who has logged on |
| `WinHighLabelSid` | 68 | `S-1-16-12288` | High integrity level |
| `WinMediumLabelSid` | 67 | `S-1-16-8192` | Medium integrity level |
| `WinLowLabelSid` | 66 | `S-1-16-4096` | Low integrity level |

## Access required on the token handle

| Name | Hex | Meaning |
|---|---|---|
| `TOKEN_QUERY` | `0x0008` | Permission to read token information |
