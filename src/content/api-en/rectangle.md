---
name: Rectangle
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Draws a rectangle — the border with the current pen, the inside filled with the current brush.
why_use: >-
  A basic shape — <b>the color is not a parameter; the pen/brush selected into the DC decides it</b>. That is GDI's core idea.
related: [Ellipse, FillRect, FrameRect, CreatePen, CreateSolidBrush]
pitfalls:
  - "The right/bottom position is not included — Rectangle(hdc,0,0,100,100) is exactly 100x100, and the border is drawn on the inside."
  - "If you do not want a border, select a PS_NULL pen (or the NULL_PEN stock object); if you do not want the inside filled, use NULL_BRUSH."
keywords: [rectangle, draw rectangle, draw box]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL Rectangle(
  HDC hdc,
  int left,
  int top,
  int right,
  int bottom
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | The DC to draw on |
| left, top | <span class="sal sal-in">[in]</span> | int | Top-left corner |
| right, bottom | <span class="sal sal-in">[in]</span> | int | Bottom-right corner (not included) |

## Terms

### Handle details

A handle is a value Windows gives you — it is not the object itself. On this page —

- **`hdc`** — a device context handle
- **Do not close GDI objects with CloseHandle** — DeleteObject for a pen/brush/font/bitmap/region you created, DeleteDC for a DC you created, and return a DC from GetDC/BeginPaint with ReleaseDC/EndPaint. Do nothing to stock objects.
- **Types cannot be mixed** — passing a DC handle where a window handle is expected fails with an error. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HDC` | A device context handle — the place you draw (screen/memory/printer) plus the current pen/brush/font/color settings, all in one record |
| `HWND` | A handle to a window |
| `HGDIOBJ` | The generic handle type representing all GDI objects (pen/brush/font/bitmap/region) |
| `COLORREF` | A color value `0x00BBGGRR` — build it with `RGB(r,g,b)` |
| **NULL** | The value 0, meaning nothing |


## Return value

Non-zero on success, 0 on failure.

## Example

```c
SelectObject(hdc, GetStockObject(NULL_PEN)); /* no border */
HBRUSH br = CreateSolidBrush(RGB(255, 200, 0));
HGDIOBJ old = SelectObject(hdc, br);
Rectangle(hdc, 10, 10, 210, 110);
SelectObject(hdc, old);
DeleteObject(br);
```
