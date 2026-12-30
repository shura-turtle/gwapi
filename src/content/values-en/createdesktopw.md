---
title: "CreateDesktopW values"
api: "CreateDesktopW"
slug_ref: "createdesktopw"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwFlags

| Name | Hex | Meaning |
|---|---|---|
| (no flag) | `0x0000` | Normal creation |
| `DF_ALLOWOTHERACCOUNTHOOK` | `0x0001` | Let hooks from processes in other accounts work on this desktop. This weakens security, so use it only when needed |

## dwDesiredAccess — all DESKTOP_* access rights

| Name | Hex | Meaning |
|---|---|---|
| `DESKTOP_READOBJECTS` | `0x0001` | Permission to read objects (windows, etc.) on the desktop |
| `DESKTOP_CREATEWINDOW` | `0x0002` | Permission to create windows on this desktop |
| `DESKTOP_CREATEMENU` | `0x0004` | Permission to create menus |
| `DESKTOP_HOOKCONTROL` | `0x0008` | Permission to install hooks (SetWindowsHookEx) |
| `DESKTOP_JOURNALRECORD` | `0x0010` | Journal record hook — permission to record input |
| `DESKTOP_JOURNALPLAYBACK` | `0x0020` | Journal playback hook — permission to replay recorded input |
| `DESKTOP_ENUMERATE` | `0x0040` | Permission to enumerate windows on the desktop (EnumDesktopWindows) |
| `DESKTOP_WRITEOBJECTS` | `0x0080` | Permission to write objects on the desktop |
| `DESKTOP_SWITCHDESKTOP` | `0x0100` | Permission to switch to this desktop with SwitchDesktop so it becomes visible |

Combined, they add up to `0x01FF`. You can also request them together with the standard rights (`DELETE` `0x00010000`, `READ_CONTROL` `0x00020000`, `WRITE_DAC` `0x00040000`, `WRITE_OWNER` `0x00080000`).

## Generic rights — what they mean for a desktop

| Value name | Hex value | What you get on a desktop |
|---|---|---|
| `GENERIC_READ` | `0x80000000` | `DESKTOP_ENUMERATE \| DESKTOP_READOBJECTS \| READ_CONTROL` |
| `GENERIC_WRITE` | `0x40000000` | `DESKTOP_CREATEMENU \| DESKTOP_CREATEWINDOW \| DESKTOP_HOOKCONTROL \| DESKTOP_JOURNALPLAYBACK \| DESKTOP_JOURNALRECORD \| DESKTOP_WRITEOBJECTS \| READ_CONTROL` |
| `GENERIC_EXECUTE` | `0x20000000` | `DESKTOP_SWITCHDESKTOP \| READ_CONTROL` |
| `GENERIC_ALL` | `0x10000000` | All DESKTOP_* + `DELETE \| READ_CONTROL \| WRITE_DAC \| WRITE_OWNER` |

Request flags combined with `|` (bitwise OR). For example, `DESKTOP_CREATEWINDOW | DESKTOP_SWITCHDESKTOP` = `0x0102`.
