---
title: "AppendMenuW values"
api: "AppendMenuW"
slug_ref: "appendmenuw"
---

All the values used on this page are collected here — no need to look anywhere else.

## uFlags (MF_*) — type (pick one)

| Name | Hex | Meaning |
|---|---|---|
| `MF_STRING` | `0x0000` | Text item (normal) |
| `MF_BITMAP` | `0x0004` | Bitmap item |
| `MF_OWNERDRAW` | `0x0100` | Owner-drawn item |
| `MF_SEPARATOR` | `0x0800` | Separator line (not clickable) |
| `MF_POPUP` | `0x0010` | Item that opens a sub-menu |

## uFlags (MF_*) — state (combinable)

| Name | Hex | Meaning |
|---|---|---|
| `MF_ENABLED` | `0x0000` | Enabled (normal) |
| `MF_GRAYED` | `0x0001` | Greyed out, not clickable |
| `MF_DISABLED` | `0x0002` | Not clickable (not greyed) |
| `MF_CHECKED` | `0x0008` | Check mark shown |
| `MF_UNCHECKED` | `0x0000` | No check mark |
| `MF_MENUBARBREAK` | `0x0020` | New column with a dividing line |
| `MF_MENUBREAK` | `0x0040` | New column (no line) |
| `MF_HELP` | `0x4000` | Help item (right-aligned) |

