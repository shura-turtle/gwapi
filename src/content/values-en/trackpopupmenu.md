---
title: "TrackPopupMenu values"
api: "TrackPopupMenu"
slug_ref: "trackpopupmenu"
---

All the values used on this page are collected here — no need to look anywhere else.

## uFlags (TPM_*) — alignment

| Name | Hex | Meaning |
|---|---|---|
| `TPM_LEFTALIGN` | `0x0000` | x is the left edge |
| `TPM_CENTERALIGN` | `0x0004` | x is the center |
| `TPM_RIGHTALIGN` | `0x0008` | x is the right edge |
| `TPM_TOPALIGN` | `0x0000` | y is the top |
| `TPM_VCENTERALIGN` | `0x0010` | y is the vertical center |
| `TPM_BOTTOMALIGN` | `0x0020` | y is the bottom |

## uFlags (TPM_*) — behavior

| Name | Hex | Meaning |
|---|---|---|
| `TPM_LEFTBUTTON` | `0x0000` | Select with left mouse button |
| `TPM_RIGHTBUTTON` | `0x0002` | Also select with right mouse button |
| `TPM_RETURNCMD` | `0x0100` | Return the chosen ID directly |
| `TPM_NONOTIFY` | `0x0080` | Do not send `WM_COMMAND` |
| `TPM_RECURSE` | `0x0001` | Allow another menu while one is shown |
| `TPM_HORIZONTAL` | `0x0000` | If it does not fit, shift sideways (default) |
| `TPM_VERTICAL` | `0x0040` | If it does not fit, shift vertically |
| `TPM_NOANIMATION` | `0x4000` | No animation |
| `TPM_LAYOUTRTL` | `0x8000` | Right-to-left layout |

