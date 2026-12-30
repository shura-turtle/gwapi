---
title: "SetThreadDesktop values"
api: "SetThreadDesktop"
slug_ref: "setthreaddesktop"
---

All the values used on this page are collected here — no need to look elsewhere.

## DESKTOP_* access rights the hDesktop handle should have

This API itself does not ask for any particular access, but the work you do after switching depends on the rights included in the handle.

| Name | Hex | Meaning |
|---|---|---|
| `DESKTOP_READOBJECTS` | `0x0001` | Permission to read objects on the desktop |
| `DESKTOP_CREATEWINDOW` | `0x0002` | Permission to create windows — essential if you are going to create a window |
| `DESKTOP_CREATEMENU` | `0x0004` | Permission to create menus |
| `DESKTOP_HOOKCONTROL` | `0x0008` | Permission to install hooks |
| `DESKTOP_JOURNALRECORD` | `0x0010` | Permission for a journal record hook |
| `DESKTOP_JOURNALPLAYBACK` | `0x0020` | Permission for a journal playback hook |
| `DESKTOP_ENUMERATE` | `0x0040` | Permission to list windows |
| `DESKTOP_WRITEOBJECTS` | `0x0080` | Permission to write objects |
| `DESKTOP_SWITCHDESKTOP` | `0x0100` | Permission to switch to it visibly with SwitchDesktop |
