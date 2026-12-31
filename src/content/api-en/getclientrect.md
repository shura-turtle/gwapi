---
name: GetClientRect
dll: user32.dll
header: winuser.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Puts the size of a window's interior (the client area — without the title bar/border) into a RECT. left/top are always 0,0.
why_use: >-
  Always needed inside WM_PAINT to know how wide the drawing area is — <b>right = width, bottom = height</b>.
related: [GetWindowRect, InvalidateRect, DrawTextW]
pitfalls:
  - "These are not screen coordinates — they start at 0,0 inside the window. If you need a screen position, combine it with ClientToScreen."
  - "If you want the outer window size, use GetWindowRect."
keywords: [client rect, window interior size, client area]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetClientRect(
  HWND   hWnd,
  LPRECT lpRect
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | window |
| lpRect | <span class="sal sal-out">[out]</span> | LPRECT | RECT that receives the size |

## Terms

### Handle details

A handle is a handle issued by Windows — not the object itself. On this page —

- **`hWnd`** — window handle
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
RECT rc;
GetClientRect(hwnd, &rc);
int w = rc.right - rc.left;   /* = rc.right */
int h = rc.bottom - rc.top;   /* = rc.bottom */
```
