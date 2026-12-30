---
title: "GetProcessWindowStation values"
api: "GetProcessWindowStation"
slug_ref: "getprocesswindowstation"
---

All the values used on this page are collected here — no need to look elsewhere.

## Related WINSTA_* access rights (to understand the returned handle)

| Name | Hex | Meaning |
|---|---|---|
| `WINSTA_ENUMDESKTOPS` | `0x0001` | Right to enumerate desktops |
| `WINSTA_READATTRIBUTES` | `0x0002` | Right to read window station attributes |
| `WINSTA_ACCESSCLIPBOARD` | `0x0004` | Right to use the clipboard |
| `WINSTA_CREATEDESKTOP` | `0x0008` | Right to create a new desktop |
| `WINSTA_WRITEATTRIBUTES` | `0x0010` | Right to write window station attributes |
| `WINSTA_ACCESSGLOBALATOMS` | `0x0020` | Right to use the global atom table |
| `WINSTA_EXITWINDOWS` | `0x0040` | Right to log off/shut down |
| `WINSTA_ENUMERATE` | `0x0100` | Right to enumerate window stations |
| `WINSTA_READSCREEN` | `0x0200` | Right to read screen attributes |
| `WINSTA_ALL_ACCESS` | `0x037F` | All WINSTA_* rights combined |
