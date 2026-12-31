---
name: CreateSolidBrush
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Creates a brush that fills solidly with one color. Used to fill the
  inside of Rectangle/Ellipse/FillRect shapes.
why_use: >-
  The basis of filling a shape's interior with color — <b>the brush
  selected into the DC becomes the interior color of every shape drawn</b>.
related: [SelectObject, DeleteObject, FillRect, CreatePen, GetStockObject]
pitfalls:
  - "Do not forget to DeleteObject every brush you create — creating one inside WM_PAINT without deleting it leaks."
  - "If you change color often, the DC_BRUSH stock object + SetDCBrushColor needs no creating/deleting."
keywords: [solid brush, create brush, fill color]
last_updated: "2026-12-30"
---

## Prototype

```c
HBRUSH CreateSolidBrush(
  COLORREF color
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| color | <span class="sal sal-in">[in]</span> | COLORREF | Brush color — RGB(r,g,b) |

## Values

**[COLORREF, brush types, hatch style values →](/gwapi/en/api/createsolidbrush/values/)**

## Terms

### Handle details

A handle is issued by Windows — it is not the object itself. On this page —

- **`HBRUSH (return)`** — a brush handle — delete it with DeleteObject
- **GDI objects must not be closed with CloseHandle** — DeleteObject for a pen/brush/font/bitmap/region you created, DeleteDC for a DC you created, ReleaseDC/EndPaint to return a DC from GetDC/BeginPaint. Do nothing to stock objects.
- **Types cannot be mixed** — passing a DC handle where a window is expected fails. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HDC` | Handle to a device context — the drawing surface (screen/memory/printer) plus the current pen/brush/font/color settings, bundled together |
| `HWND` | Handle to a window |
| `HGDIOBJ` | The generic handle type representing all GDI objects (pen/brush/font/bitmap/region) |
| `COLORREF` | A color value `0x00BBGGRR` — build it with `RGB(r,g,b)` |
| **NULL** | The value 0, meaning "nothing" |
| `HBRUSH` | A brush (interior-filling paint tool) handle |

## Return value

An HBRUSH on success, `NULL` on failure.

## Example

```c
HBRUSH br = CreateSolidBrush(RGB(30, 144, 255));
HGDIOBJ old = SelectObject(hdc, br);
Rectangle(hdc, 10, 10, 200, 100);
SelectObject(hdc, old);
DeleteObject(br);
```
