---
title: "GetUserProfileDirectoryW values"
api: "GetUserProfileDirectoryW"
slug_ref: "getuserprofiledirectoryw"
---

All the values used on this page are collected here — no need to look anywhere else.

## Token access needed on hToken

| Name | Hex | Meaning |
|---|---|---|
| `TOKEN_QUERY` | `0x0008` | Query information in the token (which user it is, and so on). This is all this API needs |
| `TOKEN_DUPLICATE` | `0x0002` | Duplicate the token (not needed for this API; needed for LoadUserProfileW) |
| `TOKEN_IMPERSONATE` | `0x0004` | Impersonate this user (not needed for this API; needed for LoadUserProfileW) |

## Common errors (GetLastError)

| Name | Hex | Meaning |
|---|---|---|
| `ERROR_INSUFFICIENT_BUFFER` | `122` (`0x7A`) | Buffer too small. Call again with the size in `lpcchSize` |
| `ERROR_INVALID_HANDLE` | `6` (`0x6`) | Token handle is wrong / already closed |
| `ERROR_ACCESS_DENIED` | `5` (`0x5`) | The token does not have `TOKEN_QUERY` access |
