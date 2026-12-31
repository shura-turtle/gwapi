---
name: FrameRect
dll: user32.dll
header: winuser.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Draws the border (1 pixel thick) of a rectangle with the given brush — the inside is not filled.
why_use: >-
  Used to outline a selected area or show a focus rectangle. The companion to FillRect.
related: [FillRect, Rectangle, CreateSolidBrush]
pitfalls:
  - "The border thickness is fixed at 1px — if you want it thicker, use Rectangle + a pen."
  - "The brush does not need to be selected; just pass it as a parameter."
keywords: [frame rect, outline, focus rectangle]
last_updated: "2026-12-30"
---

## Prototype

```c
int FrameRect(
  HDC        hDC,
  const RECT *lprc,
  HBRUSH     hbr
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hDC | <span class="sal sal-in">[in]</span> | HDC | DC |
| lprc | <span class="sal sal-in">[in]</span> | const RECT* | Rectangle to outline |
| hbr | <span class="sal sal-in">[in]</span> | HBRUSH | Brush for the border color |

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
HBRUSH br = CreateSolidBrush(RGB(255, 0, 0));
FrameRect(hdc, &rc, br);
DeleteObject(br);
```
