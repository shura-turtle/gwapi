---
title: "DrawTextW values"
api: "DrawTextW"
slug_ref: "drawtextw"
---

All the values used on this page are collected here — no need to look elsewhere.

## format (DT_*)

| Name | Hex | Meaning |
|---|---|---|
| `DT_TOP` | `0x00000000` | Align to top |
| `DT_LEFT` | `0x00000000` | Align to left |
| `DT_CENTER` | `0x00000001` | Center horizontally |
| `DT_RIGHT` | `0x00000002` | Align to right |
| `DT_VCENTER` | `0x00000004` | Center vertically (needs DT_SINGLELINE) |
| `DT_BOTTOM` | `0x00000008` | Align to bottom (needs DT_SINGLELINE) |
| `DT_WORDBREAK` | `0x00000010` | Wrap lines when the box width is full |
| `DT_SINGLELINE` | `0x00000020` | Draw as a single line |
| `DT_EXPANDTABS` | `0x00000040` | Expand tabs |
| `DT_TABSTOP` | `0x00000080` | Set the tab width (high byte) |
| `DT_NOCLIP` | `0x00000100` | Draw even outside the box |
| `DT_EXTERNALLEADING` | `0x00000200` | Include external leading in line spacing |
| `DT_CALCRECT` | `0x00000400` | Do not draw — calculate the box size needed |
| `DT_NOPREFIX` | `0x00000800` | Do not treat & as a shortcut |
| `DT_INTERNAL` | `0x00001000` | Use system font metrics |
| `DT_EDITCONTROL` | `0x00002000` | Draw like an edit control |
| `DT_PATH_ELLIPSIS` | `0x00004000` | Shorten a long path with ... |
| `DT_END_ELLIPSIS` | `0x00008000` | Add ... if the end is too long |
| `DT_MODIFYSTRING` | `0x00010000` | Actually modify the string (needs a buffer) |
| `DT_RTLREADING` | `0x00020000` | Right-to-left reading language |
| `DT_WORD_ELLIPSIS` | `0x00040000` | Truncate a word and add ... |
| `DT_HIDEPREFIX` | `0x00100000` | Hide the & underline |
| `DT_PREFIXONLY` | `0x00200000` | Draw only the underline |
