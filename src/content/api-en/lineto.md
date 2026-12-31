---
name: LineTo
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Draws a straight line with the current pen from the current position to the given position, and moves the current position to that endpoint.
why_use: >-
  The basic tool for drawing lines, graphs, and shape outlines — use it together with MoveToEx.
related: [MoveToEx, CreatePen, Rectangle]
pitfalls:
  - "The endpoint pixel is not drawn — this is done so joined lines do not leave a gap at the corner."
  - "The pen style/color/thickness come from the pen in the DC."
keywords: [line to, draw line, line draw]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL LineTo(
  HDC hdc,
  int x,
  int y
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | DC |
| x, y | <span class="sal sal-in">[in]</span> | int | Line endpoint (this pixel itself is not included) |

## Terms

### Handle details

A handle is a handle Windows gives you — it is not the object itself. On this page —

- **`hdc`** — device context handle
- **Do not close GDI objects with CloseHandle** — use DeleteObject for a pen/brush/font/bitmap/region you created, DeleteDC for a DC you created, and ReleaseDC/EndPaint to return a DC from GetDC/BeginPaint. Do nothing with stock objects.
- **Do not mix types** — passing a DC handle where a window is expected fails with an error. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HDC` | Handle to a device context — the drawing surface (screen/memory/printer) plus the current pen/brush/font/color settings, bundled like a document |
| `HWND` | Handle to a window |
| `HGDIOBJ` | Generic handle type representing all GDI objects (pen/brush/font/bitmap/region) |
| `COLORREF` | Color value `0x00BBGGRR` — build it with `RGB(r,g,b)` |
| **NULL** | The value 0, meaning nothing |


## Return value

Nonzero on success, 0 on failure.

## Example

```c
HPEN pen = CreatePen(PS_SOLID, 3, RGB(0, 0, 255));
HGDIOBJ old = SelectObject(hdc, pen);
MoveToEx(hdc, 10, 100, NULL);
LineTo(hdc, 200, 20);
SelectObject(hdc, old);
DeleteObject(pen);
```
