---
title: "GetStartupInfoW Values"
api: "GetStartupInfoW"
slug_ref: "getstartupinfow"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwFlags — main STARTF_* flags

| Name | Hex | Meaning |
|---|---|---|
| `STARTF_USESHOWWINDOW` | `0x00000001` | wShowWindow is used |
| `STARTF_USESTDHANDLES` | `0x00000100` | hStdInput/Output/Error are used |
| `STARTF_USEPOSITION` | `0x00000004` | Window position was specified |
| `STARTF_USESIZE` | `0x00000002` | Window size was specified |

## wShowWindow — main values

| Name | Hex | Meaning |
|---|---|---|
| `SW_HIDE` | `0` | Window hidden |
| `SW_SHOWNORMAL` | `1` | Shown normally |
