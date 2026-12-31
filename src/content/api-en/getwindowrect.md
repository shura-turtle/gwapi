---
name: GetWindowRect
dll: user32.dll
header: winuser.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Puts the on-screen position and size of a whole window (including title bar and borders) into a RECT.
why_use: >-
  Use it to know where a window is on screen, or which region to capture in a screenshot — <b>the coordinates are relative to the whole screen</b>.
related: [GetClientRect, BitBlt, InvalidateRect]
pitfalls:
  - "If you only need the client area, use GetClientRect — this one includes the borders."
  - "With DPI scaling, the values may be virtualized depending on the process's DPI awareness."
keywords: [window rect, window position, screen coordinates]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetWindowRect(
  HWND   hWnd,
  LPRECT lpRect
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | window |
| lpRect | <span class="sal sal-out">[out]</span> | LPRECT | Where the screen-coordinate RECT is written |

## Terms

### Handle details

A handle is a handle Windows gives you — it is not the object itself. On this page —

- **`hWnd`** — window handle
- **Do not close GDI objects with CloseHandle** — use DeleteObject for a pen/brush/font/bitmap/region you created, DeleteDC for a DC you created, and ReleaseDC/EndPaint to return a DC from GetDC/BeginPaint. Do nothing with stock objects.
- **Do not mix types** — passing a DC handle where a window is expected fails with an error. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HDC` | Handle to a device context — the drawing surface (screen/memory/printer) plus the current pen/brush/font/color settings, bundled like a document |
| `HWND` | Handle to a window |
| `HGDIOBJ` | Generic handle type representing all GDI objects (pen/brush/font/bitmap/region) |
| `COLORREF` | Color value `0x00BBGGRR` — build it with `RGB(r,g,b)` |
| **NULL** | The value 0, meaning nothing |
| `RECT` | A rectangular region — `left, top, right, bottom`. right/bottom are excluded (exclusive) — width is `right-left` |


## Return value

Nonzero on success, 0 on failure.

## Example

```c
RECT rc;
GetWindowRect(hwnd, &rc);
int w = rc.right - rc.left;
int h = rc.bottom - rc.top;
/* rc.left, rc.top are the position on screen */
```
