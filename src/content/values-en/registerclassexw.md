---
title: "RegisterClassExW values"
api: "RegisterClassExW"
slug_ref: "registerclassexw"
---

All the values used on this page are collected here — no need to look elsewhere.

## WNDCLASSEXW.style — all CS_* flags

| Name | Hex | Meaning |
|---|---|---|
| `CS_VREDRAW` | `0x0001` | Redraw when the height changes |
| `CS_HREDRAW` | `0x0002` | Redraw when the width changes |
| `CS_DBLCLKS` | `0x0008` | Send double-click messages |
| `CS_OWNDC` | `0x0020` | Its own DC |
| `CS_CLASSDC` | `0x0040` | The whole class shares one DC |
| `CS_PARENTDC` | `0x0080` | Use the parent DC |
| `CS_NOCLOSE` | `0x0200` | Close button cannot be used |
| `CS_SAVEBITS` | `0x0800` | Save the image underneath |
| `CS_BYTEALIGNCLIENT` | `0x1000` | Byte-align the client area |
| `CS_BYTEALIGNWINDOW` | `0x2000` | Byte-align the window |
| `CS_GLOBALCLASS` | `0x4000` | Global class (for DLLs) |
| `CS_IME` | `0x00010000` | Use IME |
| `CS_DROPSHADOW` | `0x00020000` | Drop a shadow |
