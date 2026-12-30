---
title: "GetThreadDesktop values"
api: "GetThreadDesktop"
slug_ref: "getthreaddesktop"
---

All the values used on this page are collected here — no need to look anywhere else.

## Related DESKTOP_* access rights (to understand the returned handle)

| Name | Hex | Meaning |
|---|---|---|
| `DESKTOP_READOBJECTS` | `0x0001` | Read objects on the desktop |
| `DESKTOP_CREATEWINDOW` | `0x0002` | Create windows |
| `DESKTOP_CREATEMENU` | `0x0004` | Create menus |
| `DESKTOP_HOOKCONTROL` | `0x0008` | Install hooks |
| `DESKTOP_JOURNALRECORD` | `0x0010` | Journal record hook |
| `DESKTOP_JOURNALPLAYBACK` | `0x0020` | Journal playback hook |
| `DESKTOP_ENUMERATE` | `0x0040` | Enumerate windows |
| `DESKTOP_WRITEOBJECTS` | `0x0080` | Write objects |
| `DESKTOP_SWITCHDESKTOP` | `0x0100` | Switch to make it visible with SwitchDesktop |
