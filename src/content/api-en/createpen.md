---
name: CreatePen
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Creates a pen for drawing lines — style (solid/dotted/dashed), width,
  and color can be set.
why_use: >-
  The pen in the DC decides the color/width of shape outlines and lines.
  <b>With a width greater than 1, styles like PS_DASH no longer work</b>
  (a cosmetic pen limitation).
related: [SelectObject, DeleteObject, CreateSolidBrush, LineTo, Rectangle]
pitfalls:
  - "Width 0 means one device pixel wide (always 1px)."
  - "Combining width >1 with a dash/dot style tends to produce a solid line — a geometric pen (ExtCreatePen) is needed."
  - "DeleteObject every pen you create."
keywords: [create pen, line color, outline width]
last_updated: "2026-12-30"
---

## Prototype

```c
HPEN CreatePen(
  int      iStyle,
  int      cWidth,
  COLORREF color
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| iStyle | <span class="sal sal-in">[in]</span> | int | Line style PS_* |
| cWidth | <span class="sal sal-in">[in]</span> | int | Width in pixels — 0 means 1px |
| color | <span class="sal sal-in">[in]</span> | COLORREF | Pen color |

## Values

**[Pen styles, geometric pen flags, COLORREF values →](/gwapi/en/api/createpen/values/)**

## Terms

### Handle details

A handle is issued by Windows — it is not the object itself. On this page —

- **`HPEN (return)`** — a pen handle — delete it with DeleteObject
- **GDI objects must not be closed with CloseHandle** — DeleteObject for a pen/brush/font/bitmap/region you created, DeleteDC for a DC you created, ReleaseDC/EndPaint to return a DC from GetDC/BeginPaint. Do nothing to stock objects.
- **Types cannot be mixed** — passing a DC handle where a window is expected fails. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HDC` | Handle to a device context — the drawing surface (screen/memory/printer) plus the current pen/brush/font/color settings, bundled together |
| `HWND` | Handle to a window |
| `HGDIOBJ` | The generic handle type representing all GDI objects (pen/brush/font/bitmap/region) |
| `COLORREF` | A color value `0x00BBGGRR` — build it with `RGB(r,g,b)` |
| **NULL** | The value 0, meaning "nothing" |
| `HPEN` | A pen (line-drawing tool) handle |

## Return value

An HPEN on success, `NULL` on failure.

## Example

```c
HPEN pen = CreatePen(PS_DASH, 1, RGB(255, 0, 0));
HGDIOBJ old = SelectObject(hdc, pen);
MoveToEx(hdc, 10, 10, NULL);
LineTo(hdc, 200, 10);   /* red dashed line */
SelectObject(hdc, old);
DeleteObject(pen);
```
