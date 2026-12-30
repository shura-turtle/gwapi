---
title: "CreateProcessWithTokenW values"
api: "CreateProcessWithTokenW"
slug_ref: "createprocesswithtokenw"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwLogonFlags — LOGON_* flags

| Name | Hex | Meaning |
|---|---|---|
| `LOGON_WITH_PROFILE` | `0x00000001` | Also load the profile (HKCU registry) of the user who owns the token |
| `LOGON_NETCREDENTIALS_ONLY` | `0x00000002` | The process runs as the token, but network access uses only the token's credentials (runas /netonly style) |

The two cannot be used at the same time.

## dwCreationFlags — CREATE_* flags usable with this API

| Name | Hex | Meaning |
|---|---|---|
| `CREATE_SUSPENDED` | `0x00000004` | Starts with the main thread stopped — it runs only after ResumeThread |
| `CREATE_NEW_CONSOLE` | `0x00000010` | Open a new console window |
| `CREATE_NEW_PROCESS_GROUP` | `0x00000200` | New process group (separate Ctrl+C signal) |
| `CREATE_UNICODE_ENVIRONMENT` | `0x00000400` | The lpEnvironment block is Unicode (UTF-16) |
| `CREATE_SEPARATE_WOW_VDM` | `0x00000800` | Separate VDM for 16-bit programs (legacy) |
| `CREATE_DEFAULT_ERROR_MODE` | `0x04000000` | Show error dialogs as usual |

## Access required on hToken — TOKEN_* values

| Name | Hex | Meaning |
|---|---|---|
| `TOKEN_ASSIGN_PRIMARY` | `0x0001` | Permission to assign this token as a process's primary token |
| `TOKEN_DUPLICATE` | `0x0002` | Permission to duplicate the token |
| `TOKEN_QUERY` | `0x0008` | Permission to read token information |
