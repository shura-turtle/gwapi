---
name: SetPixel
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Puts a color at one position (x,y) in a DC — draws a single pixel.
why_use: >-
  Easy for plotting points and testing. But <b>looping this to draw thousands of pixels is very slow</b> — writing directly to a DIBSection's memory is many times faster.
related: [GetPixel, CreateDIBSection, Rectangle]
pitfalls:
  - "The color returned may not exactly match the color requested — the device uses the closest color."
  - "A position outside the clipping region does nothing and returns -1."
keywords: [set pixel, plot point, draw pixel]
last_updated: "2026-12-30"
---

## Prototype

```c
COLORREF SetPixel(
  HDC      hdc,
  int      x,
  int      y,
  COLORREF color
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | The DC to draw on |
| x, y | <span class="sal sal-in">[in]</span> | int | Pixel position |
| color | <span class="sal sal-in">[in]</span> | COLORREF | The color to set — RGB(r,g,b) |

## Values

All values used on this page are collected here — no need to look elsewhere.

### COLORREF — color value

Built with the `RGB(r,g,b)` macro — the value is `0x00BBGGRR` (red is the lowest byte). For example `RGB(255,0,0)` = `0x000000FF` red, `RGB(0,0,255)` = `0x00FF0000` blue. Note the byte order is reversed compared with the HTML color `#RRGGBB`.


## Terms

### Handle details

A handle is a handle issued by Windows — it is not the object itself. On this page —

- **`hdc`** — device context handle
- **GDI objects must not be closed with CloseHandle** — a pen/brush/font/bitmap/region you created goes to DeleteObject, a DC you created to DeleteDC, and a DC from GetDC/BeginPaint must be returned with ReleaseDC/EndPaint. Do nothing to stock objects.
- **Types cannot be mixed** — passing a DC handle where a window handle is expected fails with an error. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HDC` | Handle of a device context — a document collecting the drawing surface (screen/memory/printer) + the current pen/brush/font/color settings |
| `HWND` | Handle of a window |
| `HGDIOBJ` | The generic handle type representing all GDI objects (pen/brush/font/bitmap/region) |
| `COLORREF` | Color value `0x00BBGGRR` — build with `RGB(r,g,b)` |
| **NULL** | The value 0, meaning nothing |


## Return value

The color actually set (may be the closest match). -1 on failure.

## Example

```c
for (int x = 0; x < 100; x++)
    SetPixel(hdc, x, 50, RGB(255, 0, 0)); /* short red line — slow */
```
