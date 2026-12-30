---
title: "GetUserObjectInformationW values"
api: "GetUserObjectInformationW"
slug_ref: "getuserobjectinformationw"
---

All the values used on this page are collected here — no need to look anywhere else.

## nIndex — all UOI_* values

| Value name | Value | What you get in pvInfo / meaning |
|---|---|---|
| `UOI_FLAGS` | `1` | `USEROBJECTFLAGS` struct — whether inheritable, whether visible |
| `UOI_NAME` | `2` | Object name string (for example `L"Default"`, `L"WinSta0"`) |
| `UOI_TYPE` | `3` | Type name string (`L"Desktop"` or `L"WindowStation"`) |
| `UOI_USER_SID` | `4` | The `SID` struct of the connected user. If there is no user, the required size is 0 |
| `UOI_HEAPSIZE` | `5` | Desktop heap size (KB) as a `ULONG`. Desktop only, Vista and later |
| `UOI_IO` | `6` | `BOOL` — whether this desktop is receiving user input (`TRUE`/`FALSE`). Desktop only, Vista and later |

## USEROBJECTFLAGS.dwFlags

| Name | Hex | Meaning |
|---|---|---|
| (no flag) | `0x0000` | Normal |
| `WSF_VISIBLE` | `0x0001` | The window station is visible — present on the interactive window station |
