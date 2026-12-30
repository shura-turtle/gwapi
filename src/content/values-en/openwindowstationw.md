---
title: "OpenWindowStationW values"
api: "OpenWindowStationW"
slug_ref: "openwindowstationw"
---

All the values used on this page are collected here — no need to look anywhere else.

## dwDesiredAccess — all WINSTA_* access rights

| Name | Hex | Meaning |
|---|---|---|
| `WINSTA_ENUMDESKTOPS` | `0x0001` | Permission to enumerate desktops (EnumDesktops) |
| `WINSTA_READATTRIBUTES` | `0x0002` | Permission to read window station information |
| `WINSTA_ACCESSCLIPBOARD` | `0x0004` | Permission to use the clipboard |
| `WINSTA_CREATEDESKTOP` | `0x0008` | Permission to create a new desktop |
| `WINSTA_WRITEATTRIBUTES` | `0x0010` | Permission to write window station information |
| `WINSTA_ACCESSGLOBALATOMS` | `0x0020` | Permission to use the global atom table |
| `WINSTA_EXITWINDOWS` | `0x0040` | Permission to log off/shut down with ExitWindowsEx |
| `WINSTA_ENUMERATE` | `0x0100` | Permission to enumerate window stations (EnumWindowStations) |
| `WINSTA_READSCREEN` | `0x0200` | Permission to read screen information |
| `WINSTA_ALL_ACCESS` | `0x037F` | All of the above WINSTA_* rights combined (standard rights not included) |

Standard rights: `DELETE` `0x00010000`, `READ_CONTROL` `0x00020000`, `WRITE_DAC` `0x00040000`, `WRITE_OWNER` `0x00080000`. Generic rights: `GENERIC_READ` (`0x80000000`) = ENUMDESKTOPS+ENUMERATE+READATTRIBUTES+READSCREEN+READ_CONTROL, `GENERIC_WRITE` (`0x40000000`) = ACCESSCLIPBOARD+CREATEDESKTOP+WRITEATTRIBUTES+READ_CONTROL, `GENERIC_EXECUTE` (`0x20000000`) = ACCESSGLOBALATOMS+EXITWINDOWS+READ_CONTROL, `GENERIC_ALL` (`0x10000000`) = all of them.
