---
title: "BitBlt Values"
api: "BitBlt"
slug_ref: "bitblt"
---

All the values used on this page are collected here — no need to look elsewhere.

## ROP codes (dwRop) — how the image is combined

| Name | Hex | Meaning |
|---|---|---|
| `SRCCOPY` | `0x00CC0020` | Copy the source as-is (the most commonly used) |
| `SRCPAINT` | `0x00EE0086` | Source OR destination |
| `SRCAND` | `0x008800C6` | Source AND destination (used for masking) |
| `SRCINVERT` | `0x00660046` | Source XOR destination |
| `SRCERASE` | `0x00440328` | Source AND (NOT destination) |
| `NOTSRCCOPY` | `0x00330008` | Copy the source inverted |
| `NOTSRCERASE` | `0x001100A6` | NOT (source OR destination) |
| `MERGECOPY` | `0x00C000CA` | Source AND pattern (brush) |
| `MERGEPAINT` | `0x00BB0226` | (NOT source) OR destination |
| `PATCOPY` | `0x00F00021` | Copy the brush pattern |
| `PATPAINT` | `0x00FB0A09` | Pattern OR (NOT source) OR destination |
| `PATINVERT` | `0x005A0049` | Pattern XOR destination |
| `DSTINVERT` | `0x00550009` | Invert the destination |
| `BLACKNESS` | `0x00000042` | Fill with black |
| `WHITENESS` | `0x00FF0062` | Fill with white |
| `CAPTUREBLT` | `0x40000000` | Capture including layered windows (combine with SRCCOPY) |
| `NOMIRRORBITMAP` | `0x80000000` | Do not do RTL mirroring |
