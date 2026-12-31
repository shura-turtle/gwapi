---
name: SetDIBits
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Copies pixels from your own buffer into a bitmap — the reverse of GetDIBits.
why_use: >-
  Used to put pixels you computed, or a picture read from a file, into a bitmap and show it on screen.
related: [GetDIBits, CreateDIBSection, StretchBlt]
pitfalls:
  - "The bitmap must not still be selected into a DC."
  - "If bottom-up/top-down (biHeight positive/negative) is wrong, the picture will appear upside down."
keywords: [set dibits, put pixels, load picture]
last_updated: "2026-12-30"
---

## Prototype

```c
int SetDIBits(
  HDC              hdc,
  HBITMAP          hbm,
  UINT             start,
  UINT             cLines,
  const VOID       *lpBits,
  const BITMAPINFO *lpbmi,
  UINT             ColorUse
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | Reference DC |
| hbm | <span class="sal sal-in">[in]</span> | HBITMAP | Bitmap to put into |
| start | <span class="sal sal-in">[in]</span> | UINT | Starting scan line |
| cLines | <span class="sal sal-in">[in]</span> | UINT | Number of scan lines |
| lpBits | <span class="sal sal-in">[in]</span> | const VOID* | Pixel buffer |
| lpbmi | <span class="sal sal-in">[in]</span> | BITMAPINFO* | Description of the buffer's format |
| ColorUse | <span class="sal sal-in">[in]</span> | UINT | DIB_RGB_COLORS |

## Values

All the values used on this page are collected here — no need to look elsewhere.

| Name | Hex | Meaning |
|---|---|---|
| `DIB_RGB_COLORS` | `0x0 (0)` | RGB color table |
| `DIB_PAL_COLORS` | `0x1 (1)` | Palette index |


## Terms

### Handle details

A handle is a handle given by Windows — not the object itself. On this page —

- **`hdc`** — reference DC
- **`hbm`** — bitmap handle
- **GDI objects must not be closed with CloseHandle** — a pen/brush/font/bitmap/region you created goes to DeleteObject, a DC you created goes to DeleteDC, and a DC obtained from GetDC/BeginPaint must be handed back with ReleaseDC/EndPaint. Do nothing to a stock object.
- **Types cannot be mixed** — passing a DC handle where a window is expected fails with an error. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HDC` | Handle of a device context — a document collecting the drawing surface (screen/memory/printer) + the current pen/brush/font/color settings |
| `HWND` | Handle of a window |
| `HGDIOBJ` | General handle type representing all GDI objects (pen/brush/font/bitmap/region) |
| `COLORREF` | Color value `0x00BBGGRR` — build it with `RGB(r,g,b)` |
| **NULL** | The value 0 meaning nothing |


## Return value

The number of scan lines copied. On failure, 0.

## Example

```c
/* put the pixels buffer (32bpp top-down) into bmp */
SetDIBits(hdc, bmp, 0, 240, pixels, &bmi, DIB_RGB_COLORS);
```
