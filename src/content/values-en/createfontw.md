---
title: "CreateFontW values"
api: "CreateFontW"
slug_ref: "createfontw"
---

All the values used on this page are collected here — no need to look elsewhere.

## Weight (FW_*)

| Name | Hex | Meaning |
|---|---|---|
| `FW_DONTCARE` | `0x0 (0)` | No preference (becomes 400) |
| `FW_THIN` | `0x64 (100)` | Thinnest |
| `FW_EXTRALIGHT / FW_ULTRALIGHT` | `0xC8 (200)` | Extra light |
| `FW_LIGHT` | `0x12C (300)` | Light |
| `FW_NORMAL / FW_REGULAR` | `0x190 (400)` | Normal |
| `FW_MEDIUM` | `0x1F4 (500)` | Medium |
| `FW_SEMIBOLD / FW_DEMIBOLD` | `0x258 (600)` | Slightly bold |
| `FW_BOLD` | `0x2BC (700)` | Bold |
| `FW_EXTRABOLD / FW_ULTRABOLD` | `0x320 (800)` | Extra bold |
| `FW_HEAVY / FW_BLACK` | `0x384 (900)` | Heaviest |

## Charset / Quality / Pitch-Family

| Name | Hex | Meaning |
|---|---|---|
| `ANSI_CHARSET` | `0x0 (0)` | Western text |
| `DEFAULT_CHARSET` | `0x1 (1)` | Based on the font name (use this normally) |
| `SYMBOL_CHARSET` | `0x2 (2)` | Symbol font |
| `SHIFTJIS_CHARSET` | `0x80 (128)` | Japanese |
| `DEFAULT_QUALITY` | `0x0 (0)` | Default quality |
| `DRAFT_QUALITY` | `0x1 (1)` | Fast, rough |
| `PROOF_QUALITY` | `0x2 (2)` | Quality first |
| `NONANTIALIASED_QUALITY` | `0x3 (3)` | Edges are not smoothed |
| `ANTIALIASED_QUALITY` | `0x4 (4)` | Edges are smoothed |
| `CLEARTYPE_QUALITY` | `0x5 (5)` | ClearType (best on LCD) |
| `CLEARTYPE_NATURAL_QUALITY` | `0x6 (6)` | ClearType with natural width |
| `DEFAULT_PITCH` | `0x0 (0)` | No pitch preference |
| `FIXED_PITCH` | `0x1 (1)` | All characters the same width (monospace) |
| `VARIABLE_PITCH` | `0x2 (2)` | Widths vary |
| `FF_DONTCARE` | `0x00` | No family preference |
| `FF_ROMAN` | `0x10` | Serif (like Times) |
| `FF_SWISS` | `0x20` | Sans-serif (like Arial) |
| `FF_MODERN` | `0x30` | Monospace (like Courier) |
| `FF_SCRIPT` | `0x40` | Handwriting style |
| `FF_DECORATIVE` | `0x50` | Decorative font |
