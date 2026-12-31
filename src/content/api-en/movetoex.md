---
name: MoveToEx
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Moves the current drawing position to a new place — like lifting the pen and moving it without drawing a line. LineTo starts drawing from here.
why_use: >-
  Used as a pair with LineTo — <b>MoveToEx is the starting point, LineTo draws onward</b>.
related: [LineTo, CreatePen]
pitfalls:
  - "Pass NULL for lppt if you do not need the previous position."
  - "Rectangle/Ellipse/TextOut do not use or change the current position (unless TA_UPDATECP is set)."
keywords: [move to, move start point, current position]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL MoveToEx(
  HDC     hdc,
  int     x,
  int     y,
  LPPOINT lppt
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | DC |
| x, y | <span class="sal sal-in">[in]</span> | int | New position |
| lppt | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPPOINT | Where the previous position is put — can be NULL |

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`hdc`** — device context handle
- **GDI objects must not be closed with CloseHandle** — a pen/brush/font/bitmap/region you created goes to DeleteObject, a DC you created to DeleteDC, and a DC from GetDC/BeginPaint is returned with ReleaseDC/EndPaint. Do nothing to a stock object.
- **Types cannot be mixed** — passing a DC handle where a window is expected gives an error. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HDC` | Handle of a device context — a document bundling the drawing place (screen/memory/printer) + the current pen/brush/font/color settings |
| `HWND` | Handle of a window |
| `HGDIOBJ` | Generic handle type representing all GDI objects (pen/brush/font/bitmap/region) |
| `COLORREF` | Color value `0x00BBGGRR` — build with `RGB(r,g,b)` |
| **NULL** | The value 0 meaning nothing |
| `POINT` | A position — x, y |


## Return value

Nonzero on success, 0 on failure.

## Example

```c
MoveToEx(hdc, 10, 10, NULL);
LineTo(hdc, 110, 10);
LineTo(hdc, 110, 60);
```
