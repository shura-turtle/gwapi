---
name: Ellipse
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Draws an ellipse / circle — drawn to fit exactly inside the given rectangle, outline with the pen, interior with the brush.
why_use: >-
  If you want a circle, give a rectangle where width = height. The idea is the same as Rectangle — <b>the color comes from the pen/brush in the DC</b>.
related: [Rectangle, CreatePen, CreateSolidBrush]
pitfalls:
  - "The rectangle's right/bottom are not included."
  - "If you want to turn off the outline/fill, use the NULL_PEN / NULL_BRUSH stock objects."
keywords: [ellipse, draw circle, circle]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL Ellipse(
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
| left, top | <span class="sal sal-in">[in]</span> | int | The top-left of the bounding rectangle |
| right, bottom | <span class="sal sal-in">[in]</span> | int | The rectangle's bottom-right (not included) |

## Terms

### Handle details

A handle is a handle given out by Windows — it is not the object itself. On this page —

- **`hdc`** — a device context handle
- **GDI objects must not be closed with CloseHandle** — a pen/brush/font/bitmap/region you created goes to DeleteObject, a DC you created goes to DeleteDC, and a DC obtained from GetDC/BeginPaint must be handed back with ReleaseDC/EndPaint. Do nothing to a stock object.
- **Types cannot be mixed** — passing a DC handle where a window is expected gives an error. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HDC` | A device context handle — a document gathering the drawing surface (screen/memory/printer) + the current pen/brush/font/color settings |
| `HWND` | The handle of a window |
| `HGDIOBJ` | A generic handle type representing all GDI objects (pen/brush/font/bitmap/region) |
| `COLORREF` | A color value `0x00BBGGRR` — build it with `RGB(r,g,b)` |
| **NULL** | The value 0, meaning nothing |

## Return value

Nonzero on success, 0 on failure.

## Example

```c
/* a circle with diameter 100 */
Ellipse(hdc, 50, 50, 150, 150);
```
