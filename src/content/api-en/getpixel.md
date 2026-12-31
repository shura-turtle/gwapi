---
name: GetPixel
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Reads the pixel color at a position (x,y) in a DC.
why_use: >-
  Used for checking colors, color pickers, and wanting to know what color is on screen. <b>Calling it one by one is slow</b> — if you need a lot of pixels, take them all at once with GetDIBits.
related: [SetPixel, GetDIBits, BitBlt]
pitfalls:
  - "If the position is outside the clipping region it returns CLR_INVALID (0xFFFFFFFF) — don't confuse it with white."
  - "Reading one by one from the screen DC is very slow."
keywords: [get pixel, read color, color picker, pixel color]
last_updated: "2026-12-30"
---

## Prototype

```c
COLORREF GetPixel(
  HDC hdc,
  int x,
  int y
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | The DC to read from |
| x, y | <span class="sal sal-in">[in]</span> | int | Pixel position |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### COLORREF — color value

Built with the `RGB(r,g,b)` macro — the value is `0x00BBGGRR` (red is the lowest byte). For example `RGB(255,0,0)` = `0x000000FF` red, `RGB(0,0,255)` = `0x00FF0000` blue. Watch out: the byte order is the reverse of HTML color `#RRGGBB`.

| Name | Hex | Meaning |
|---|---|---|
| `CLR_INVALID` | `0xFFFFFFFF` | Failed / position is wrong |

## Terms

### Handle details

A handle is a handle given by Windows — it is not the thing itself. On this page —

- **`hdc`** — a device context handle
- **GDI objects must not be closed with CloseHandle** — a pen/brush/font/bitmap/region you created goes to DeleteObject, a DC you created to DeleteDC, and a DC from GetDC/BeginPaint must be handed back with ReleaseDC/EndPaint. Do nothing to a stock object.
- **Types can't be mixed** — giving a DC handle where a window is expected fails with an error. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HDC` | A device context handle — a document bundling the place you draw (screen/memory/printer) + the current pen/brush/font/color settings |
| `HWND` | The handle of a window |
| `HGDIOBJ` | A generic handle type representing all GDI objects (pen/brush/font/bitmap/region) |
| `COLORREF` | A color value `0x00BBGGRR` — build it with `RGB(r,g,b)` |
| **NULL** | The value 0, meaning nothing |

## Return value

The COLORREF at that position. `CLR_INVALID` on failure. Red = `GetRValue(c)`, green = `GetGValue(c)`, blue = `GetBValue(c)`.

## Example

```c
COLORREF c = GetPixel(hdc, 100, 50);
if (c != CLR_INVALID) {
    int r = GetRValue(c), g = GetGValue(c), b = GetBValue(c);
}
```
