---
title: "CreateWindowStationW values"
api: "CreateWindowStationW"
slug_ref: "createwindowstationw"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwFlags

| Name | Hex | Meaning |
|---|---|---|
| (no flag) | `0x0000` | If the name already exists, open the existing one |
| `CWF_CREATE_ONLY` | `0x0001` | Create a new one only — fails if it already exists (works only on Windows Vista and later) |

## dwDesiredAccess — all WINSTA_* access rights

| Name | Hex | Meaning |
|---|---|---|
| `WINSTA_ENUMDESKTOPS` | `0x0001` | Permission to enumerate desktops in the window station (EnumDesktops) |
| `WINSTA_READATTRIBUTES` | `0x0002` | Permission to read window station attributes |
| `WINSTA_ACCESSCLIPBOARD` | `0x0004` | Permission to use the clipboard |
| `WINSTA_CREATEDESKTOP` | `0x0008` | Permission to create a new desktop in this window station |
| `WINSTA_WRITEATTRIBUTES` | `0x0010` | Permission to write window station attributes |
| `WINSTA_ACCESSGLOBALATOMS` | `0x0020` | Permission to use the global atom table |
| `WINSTA_EXITWINDOWS` | `0x0040` | Permission to log off/shut down with ExitWindowsEx |
| `WINSTA_ENUMERATE` | `0x0100` | Permission to enumerate window stations (EnumWindowStations) |
| `WINSTA_READSCREEN` | `0x0200` | Permission to read screen attributes |
| `WINSTA_ALL_ACCESS` | `0x037F` | All WINSTA_* above combined (standard rights not included — request them separately if needed) |

Standard rights: `DELETE` `0x00010000`, `READ_CONTROL` `0x00020000`, `WRITE_DAC` `0x00040000`, `WRITE_OWNER` `0x00080000`.

## Generic rights — what they mean for a window station

| Value name | Hex value | What you get on a window station |
|---|---|---|
| `GENERIC_READ` | `0x80000000` | `WINSTA_ENUMDESKTOPS \| WINSTA_ENUMERATE \| WINSTA_READATTRIBUTES \| WINSTA_READSCREEN \| READ_CONTROL` |
| `GENERIC_WRITE` | `0x40000000` | `WINSTA_ACCESSCLIPBOARD \| WINSTA_CREATEDESKTOP \| WINSTA_WRITEATTRIBUTES \| READ_CONTROL` |
| `GENERIC_EXECUTE` | `0x20000000` | `WINSTA_ACCESSGLOBALATOMS \| WINSTA_EXITWINDOWS \| READ_CONTROL` |
| `GENERIC_ALL` | `0x10000000` | All WINSTA_* + standard rights |
