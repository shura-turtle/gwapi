---
name: CreateCompatibleBitmap
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Creates a new bitmap (image) with the same color format as the given DC.
  A blank sheet to select into a memory DC and draw on.
why_use: >-
  A memory DC has nowhere to draw yet — <b>the bitmap is where the actual
  pixels are stored</b>. Matching the DC's format makes BitBlt copies fast
  and keeps colors intact.
related: [CreateCompatibleDC, SelectObject, DeleteObject, CreateDIBSection]
pitfalls:
  - "If you pass the memory DC itself, you only get a 1-bit monochrome bitmap — pass the original screen/window DC. This is the most common mistake."
  - "Width/height cannot be 0."
  - "When done, remove it from the DC first (SelectObject the old one back), then DeleteObject it."
keywords: [create bitmap, offscreen bitmap, double buffer, blank image]
last_updated: "2026-12-30"
---

## Prototype

```c
HBITMAP CreateCompatibleBitmap(
  HDC hdc,
  int cx,
  int cy
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | The DC to take the color format from — pass a screen/window DC |
| cx | <span class="sal sal-in">[in]</span> | int | Width in pixels |
| cy | <span class="sal sal-in">[in]</span> | int | Height in pixels |

## Terms

### Handle details

A handle is issued by Windows — it is not the object itself. On this page —

- **`hdc`** — a device context handle
- **`HBITMAP (return)`** — a bitmap handle — delete it with DeleteObject
- **GDI objects must not be closed with CloseHandle** — DeleteObject for a pen/brush/font/bitmap/region you created, DeleteDC for a DC you created, ReleaseDC/EndPaint to return a DC from GetDC/BeginPaint. Do nothing to stock objects.
- **Types cannot be mixed** — passing a DC handle where a window is expected fails. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HDC` | Handle to a device context — the drawing surface (screen/memory/printer) plus the current pen/brush/font/color settings, bundled together |
| `HWND` | Handle to a window |
| `HGDIOBJ` | The generic handle type representing all GDI objects (pen/brush/font/bitmap/region) |
| `COLORREF` | A color value `0x00BBGGRR` — build it with `RGB(r,g,b)` |
| **NULL** | The value 0, meaning "nothing" |
| `HBITMAP` | Handle to a bitmap (pixel image) |

## Return value

An HBITMAP on success, `NULL` on failure. The bitmap's pixels are uninitialized (garbage) — fill/draw them first.

## Example

```c
HDC hdc = GetDC(hwnd);
HBITMAP bmp = CreateCompatibleBitmap(hdc, 400, 300);
HDC mem = CreateCompatibleDC(hdc);
HGDIOBJ old = SelectObject(mem, bmp);
PatBlt(mem, 0, 0, 400, 300, WHITENESS); /* fill white first */
SelectObject(mem, old);
DeleteDC(mem);
DeleteObject(bmp);
ReleaseDC(hwnd, hdc);
```
