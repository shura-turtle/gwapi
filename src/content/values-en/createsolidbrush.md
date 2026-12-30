---
title: "CreateSolidBrush values"
api: "CreateSolidBrush"
slug_ref: "createsolidbrush"
---

All the values used on this page are collected here — no need to look elsewhere.

## COLORREF — color value

Built with the `RGB(r,g,b)` macro — the value is `0x00BBGGRR` (red is the lowest byte). For example, `RGB(255,0,0)` = `0x000000FF` is red, and `RGB(0,0,255)` = `0x00FF0000` is blue. Note that the byte order is the reverse of the HTML color `#RRGGBB`.

## Brush types (used in LOGBRUSH.lbStyle — for CreateBrushIndirect)

| Name | Hex | Meaning |
|---|---|---|
| `BS_SOLID` | `0x0 (0)` | Solid fill |
| `BS_NULL / BS_HOLLOW` | `0x1 (1)` | No fill (hollow inside) |
| `BS_HATCHED` | `0x2 (2)` | Hatched pattern (HS_*) |
| `BS_PATTERN` | `0x3 (3)` | Bitmap pattern |
| `BS_INDEXED` | `0x4 (4)` | Palette index |
| `BS_DIBPATTERN` | `0x5 (5)` | DIB pattern |
| `BS_DIBPATTERNPT` | `0x6 (6)` | DIB pattern (pointer) |
| `BS_PATTERN8X8` | `0x7 (7)` | 8x8 bitmap pattern |
| `BS_DIBPATTERN8X8` | `0x8 (8)` | 8x8 DIB pattern |
| `BS_MONOPATTERN` | `0x9 (9)` | Monochrome pattern |

## Hatch patterns (HS_*)

| Name | Hex | Meaning |
|---|---|---|
| `HS_HORIZONTAL` | `0x0 (0)` | Horizontal lines — |
| `HS_VERTICAL` | `0x1 (1)` | Vertical lines \| |
| `HS_FDIAGONAL` | `0x2 (2)` | Diagonal lines \\ |
| `HS_BDIAGONAL` | `0x3 (3)` | Diagonal lines / |
| `HS_CROSS` | `0x4 (4)` | Horizontal + vertical + |
| `HS_DIAGCROSS` | `0x5 (5)` | Two diagonals X |
