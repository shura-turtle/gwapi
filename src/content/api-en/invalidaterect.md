---
name: InvalidateRect
dll: user32.dll
header: winuser.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Marks a region of a window as 'needs repainting' — Windows will then send a WM_PAINT.
why_use: >-
  When data changes, notifying this way instead of drawing directly is the normal path — <b>drawing code lives in one place, inside WM_PAINT, so it stays tidy</b>. If you want it drawn immediately, call UpdateWindow as well.
related: [BeginPaint, GetClientRect, UpdateWindow]
pitfalls:
  - "If lprc is NULL, the whole window is repainted."
  - "With bErase TRUE the background is cleared first — that can flicker, so with double-buffering leave it FALSE."
  - "This does not draw immediately — it only puts a WM_PAINT into the message queue."
keywords: [invalidate, request repaint, repaint, refresh window]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL InvalidateRect(
  HWND       hWnd,
  const RECT *lpRect,
  BOOL       bErase
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | window |
| lpRect | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | const RECT* | The region to repaint (client coordinates) — NULL means the whole thing |
| bErase | <span class="sal sal-in">[in]</span> | BOOL | Whether to clear the background |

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
/* data changed — request a repaint */
InvalidateRect(hwnd, NULL, FALSE);
/* if needed immediately: UpdateWindow(hwnd); */
```
