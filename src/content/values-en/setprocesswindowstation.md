---
title: "SetProcessWindowStation values"
api: "SetProcessWindowStation"
slug_ref: "setprocesswindowstation"
---

All the values used on this page are collected here — no need to look elsewhere.

## WINSTA_* access rights the hWinSta handle should have

The work you do after attaching depends on the rights included in the handle.

| Name | Hex | Meaning |
|---|---|---|
| `WINSTA_ENUMDESKTOPS` | `0x0001` | Permission to list desktops |
| `WINSTA_READATTRIBUTES` | `0x0002` | Permission to read window station attributes |
| `WINSTA_ACCESSCLIPBOARD` | `0x0004` | Permission to use the clipboard |
| `WINSTA_CREATEDESKTOP` | `0x0008` | Permission to create a new desktop |
| `WINSTA_WRITEATTRIBUTES` | `0x0010` | Permission to write window station attributes |
| `WINSTA_ACCESSGLOBALATOMS` | `0x0020` | Permission to use the global atom table |
| `WINSTA_EXITWINDOWS` | `0x0040` | Permission to log off/shut down |
| `WINSTA_ENUMERATE` | `0x0100` | Permission to list window stations |
| `WINSTA_READSCREEN` | `0x0200` | Permission to read screen attributes |
| `WINSTA_ALL_ACCESS` | `0x037F` | All WINSTA_* combined |
