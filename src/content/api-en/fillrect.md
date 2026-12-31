---
name: FillRect
dll: user32.dll
header: winuser.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Fills a rectangle with the given brush — unlike Rectangle, the brush is passed directly as a parameter and no border is drawn.
why_use: >-
  The easiest way to fill a background or highlight a selected area — <b>a stock brush can also be passed as a system color brush, like (HBRUSH)(COLOR_WINDOW+1)</b>.
related: [FrameRect, Rectangle, CreateSolidBrush, GetStockObject]
pitfalls:
  - "To pass a system color brush, use the form (HBRUSH)(INT_PTR)(COLOR_BTNFACE + 1) — forgetting the +1 is a common mistake."
  - "right/bottom are not included."
keywords: [fill rect, background fill, highlight]
last_updated: "2026-12-30"
---

## Prototype

```c
int FillRect(
  HDC        hDC,
  const RECT *lprc,
  HBRUSH     hbr
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hDC | <span class="sal sal-in">[in]</span> | HDC | DC |
| lprc | <span class="sal sal-in">[in]</span> | const RECT* | Rectangle to fill |
| hbr | <span class="sal sal-in">[in]</span> | HBRUSH | Brush — may be a stock/system color brush |

## Values

**[System color Values →](/gwapi/en/api/fillrect/values/)**

## Terms

### Handle details

A handle is a handle issued by Windows — not the object itself. On this page —

- **`hDC`** — device context handle
- **`hbr`** — brush handle
- **GDI objects must not be closed with CloseHandle** — a pen/brush/font/bitmap/region you created goes to DeleteObject, a DC you created goes to DeleteDC, and a DC from GetDC/BeginPaint is returned with ReleaseDC/EndPaint. Do nothing with stock objects.
- **Types cannot be mixed** — passing a DC handle where a window is expected causes an error. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HDC` | Handle of a device context — the drawing surface (screen/memory/printer) plus the current pen/brush/font/color settings, kept together |
| `HWND` | Handle of a window |
| `HGDIOBJ` | Generic handle type representing all GDI objects (pen/brush/font/bitmap/region) |
| `COLORREF` | Color value `0x00BBGGRR` — build it with `RGB(r,g,b)` |
| **NULL** | The value 0, meaning nothing |
| `RECT` | A rectangular area — `left, top, right, bottom`. right/bottom are not included (exclusive) — the width is `right-left` |


## Return value

Nonzero on success, 0 on failure.

## Example

```c
RECT rc = {10, 10, 210, 110};
FillRect(hdc, &rc, (HBRUSH)(COLOR_WINDOW + 1));
HBRUSH br = CreateSolidBrush(RGB(255, 220, 0));
RECT rc2 = {20, 20, 100, 60};
FillRect(hdc, &rc2, br);
DeleteObject(br);
```
