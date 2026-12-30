---
title: "CreatePen values"
api: "CreatePen"
slug_ref: "createpen"
---

All the values used on this page are collected here — no need to look elsewhere.

## Pen styles (PS_*)

| Name | Hex | Meaning |
|---|---|---|
| `PS_SOLID` | `0x0 (0)` | Solid line |
| `PS_DASH` | `0x1 (1)` | Dashed line - - - |
| `PS_DOT` | `0x2 (2)` | Dotted line . . . |
| `PS_DASHDOT` | `0x3 (3)` | Dash + dot - . - . |
| `PS_DASHDOTDOT` | `0x4 (4)` | Dash + two dots - . . - |
| `PS_NULL` | `0x5 (5)` | No line drawn (no border) |
| `PS_INSIDEFRAME` | `0x6 (6)` | Border drawn only inside the shape |
| `PS_USERSTYLE` | `0x7 (7)` | Your own style (ExtCreatePen) |
| `PS_ALTERNATE` | `0x8 (8)` | Every other pixel |

## Geometric pen flags (combined in ExtCreatePen)

| Name | Hex | Meaning |
|---|---|---|
| `PS_ENDCAP_ROUND` | `0x00000000` | Round line ends |
| `PS_ENDCAP_SQUARE` | `0x00000100` | Square line ends |
| `PS_ENDCAP_FLAT` | `0x00000200` | Flat line ends |
| `PS_JOIN_ROUND` | `0x00000000` | Round corner joins |
| `PS_JOIN_BEVEL` | `0x00001000` | Beveled corner joins |
| `PS_JOIN_MITER` | `0x00002000` | Pointed corner joins |
| `PS_COSMETIC` | `0x00000000` | Cosmetic pen |
| `PS_GEOMETRIC` | `0x00010000` | Geometric pen |
## COLORREF — color value

Built with the `RGB(r,g,b)` macro — the value is `0x00BBGGRR` (red is the lowest byte). For example, `RGB(255,0,0)` = `0x000000FF` is red, and `RGB(0,0,255)` = `0x00FF0000` is blue. Note that the byte order is the reverse of the HTML color `#RRGGBB`.
