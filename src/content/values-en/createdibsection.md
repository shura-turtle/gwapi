---
title: "CreateDIBSection values"
api: "CreateDIBSection"
slug_ref: "createdibsection"
---

All the values used on this page are collected here — no need to look elsewhere.

## Important BITMAPINFOHEADER fields

| Field | Meaning |
|---|---|
| `biSize` | `sizeof(BITMAPINFOHEADER)` = 40 |
| `biWidth` | Width in pixels |
| `biHeight` | Height — negative means top-down |
| `biPlanes` | Always 1 |
| `biBitCount` | Bits per pixel — 32 is the most common (BGRA) |
| `biCompression` | BI_RGB (0) = uncompressed |
| `biSizeImage` | Can be 0 for BI_RGB |

## Values

| Name | Hex | Meaning |
|---|---|---|
| `DIB_RGB_COLORS` | `0x0 (0)` | The color table holds RGB values |
| `DIB_PAL_COLORS` | `0x1 (1)` | The color table holds palette indexes |
| `BI_RGB` | `0x0 (0)` | Uncompressed |
| `BI_RLE8` | `0x1 (1)` | RLE 8-bit compression |
| `BI_RLE4` | `0x2 (2)` | RLE 4-bit compression |
| `BI_BITFIELDS` | `0x3 (3)` | Format described by bit masks |
| `BI_JPEG` | `0x4 (4)` | JPEG (for printers) |
| `BI_PNG` | `0x5 (5)` | PNG (for printers) |
