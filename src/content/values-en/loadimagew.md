---
title: "LoadImageW values"
api: "LoadImageW"
slug_ref: "loadimagew"
---

All the values used on this page are collected here — no need to look anywhere else.

## type (IMAGE_*) — image type

| Name | Hex | Meaning |
|---|---|---|
| `IMAGE_BITMAP` | `0` | Bitmap image |
| `IMAGE_ICON` | `1` | Icon |
| `IMAGE_CURSOR` | `2` | Mouse cursor |

## fuLoad (LR_*) — load flags

| Name | Hex | Meaning |
|---|---|---|
| `LR_DEFAULTCOLOR` | `0x0000` | Default color (normal) |
| `LR_MONOCHROME` | `0x0001` | Black-and-white image |
| `LR_COLOR` | `0x0002` | Color image (legacy) |
| `LR_COPYRETURNORG` | `0x0004` | Return original handle (no copy) |
| `LR_COPYDELETEORG` | `0x0008` | Copy, then delete original |
| `LR_LOADFROMFILE` | `0x0010` | Load from file (name = path) |
| `LR_LOADTRANSPARENT` | `0x0020` | Make first color transparent |
| `LR_DEFAULTSIZE` | `0x0040` | Use system default size |
| `LR_VGACOLOR` | `0x0080` | VGA colors (legacy) |
| `LR_LOADMAP3DCOLORS` | `0x1000` | Map to 3D colors |
| `LR_CREATEDIBSECTION` | `0x2000` | Load as DIB section (bitmap) |
| `LR_COPYFROMRESOURCE` | `0x4000` | Really copy from resource |
| `LR_SHARED` | `0x8000` | Shared — do not destroy yourself |

## System icons/cursors (use with hInst=NULL)

| Name | Hex | Meaning |
|---|---|---|
| `IDI_APPLICATION` | `32512` | Default program icon |
| `IDI_ERROR / IDI_HAND` | `32513` | Error icon |
| `IDI_QUESTION` | `32514` | Question icon |
| `IDI_WARNING / IDI_EXCLAMATION` | `32515` | Warning icon |
| `IDI_INFORMATION / IDI_ASTERISK` | `32516` | Information icon |
| `IDI_SHIELD` | `32518` | UAC shield icon |
| `IDC_ARROW` | `32512` | Normal arrow cursor |
| `IDC_IBEAM` | `32513` | Text cursor |
| `IDC_WAIT` | `32514` | Wait cursor |
| `IDC_HAND` | `32649` | Hand cursor (link) |

