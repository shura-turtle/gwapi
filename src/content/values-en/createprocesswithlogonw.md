---
title: "CreateProcessWithLogonW values"
api: "CreateProcessWithLogonW"
slug_ref: "createprocesswithlogonw"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwLogonFlags — LOGON_* flags

| Name | Hex | Meaning |
|---|---|---|
| `LOGON_WITH_PROFILE` | `0x00000001` | Also load the user's profile (registry hive, environment). Needed for programs that require HKCU. Takes a little longer |
| `LOGON_NETCREDENTIALS_ONLY` | `0x00000002` | The process runs as yourself, and the given account is used only when accessing the network. The password is not checked — you find out only when the network is used |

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

This API does not accept the full set of flags CreateProcessW does — only the list above is officially usable. Priority class flags do not work here.
