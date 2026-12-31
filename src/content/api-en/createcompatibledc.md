---
name: CreateCompatibleDC
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Creates a new in-memory drawing surface (memory DC) of the same type as
  the screen. Used to draw a bitmap behind the scenes first, then copy it
  onto the screen in one go.
why_use: >-
  The start of double-buffering — <b>drawing directly on screen flickers</b>.
  Drawing into a memory DC first and copying with BitBlt is smooth. Taking
  screenshots uses this too.
related: [CreateCompatibleBitmap, SelectObject, BitBlt, DeleteDC]
pitfalls:
  - "Close it with DeleteDC when done — not ReleaseDC."
  - "A new memory DC only contains a 1x1 monochrome bitmap — select your own bitmap in with SelectObject first, or everything you draw disappears."
  - "Passing NULL gives a DC compatible with the screen."
keywords: [memory dc, double buffer, offscreen, draw behind the scenes, screenshot]
last_updated: "2026-12-30"
---

## Prototype

```c
HDC CreateCompatibleDC(
  HDC hdc
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HDC | Which device it should match. For the screen pass a window DC; `NULL` gives one matching the screen |

## Terms

### Handle details

A handle is issued by Windows — it is not the object itself. On this page —

- **`hdc`** — a device context handle. Obtained from: GetDC / BeginPaint / CreateCompatibleDC
- **GDI objects must not be closed with CloseHandle** — DeleteObject for a pen/brush/font/bitmap/region you created, DeleteDC for a DC you created, ReleaseDC/EndPaint to return a DC from GetDC/BeginPaint. Do nothing to stock objects.
- **Types cannot be mixed** — passing a DC handle where a window is expected fails. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HDC` | Handle to a device context — the drawing surface (screen/memory/printer) plus the current pen/brush/font/color settings, bundled together |
| `HWND` | Handle to a window |
| `HGDIOBJ` | The generic handle type representing all GDI objects (pen/brush/font/bitmap/region) |
| `COLORREF` | A color value `0x00BBGGRR` — build it with `RGB(r,g,b)` |
| **NULL** | The value 0, meaning "nothing" |

## Return value

The memory DC's HDC on success. `NULL` on failure — check `GetLastError()`.

## Example

```c
HDC hdc = GetDC(hwnd);
HDC mem = CreateCompatibleDC(hdc);
HBITMAP bmp = CreateCompatibleBitmap(hdc, 800, 600);
HGDIOBJ old = SelectObject(mem, bmp);
/* draw freely into mem */
BitBlt(hdc, 0, 0, 800, 600, mem, 0, 0, SRCCOPY);
SelectObject(mem, old);
DeleteObject(bmp);
DeleteDC(mem);
ReleaseDC(hwnd, hdc);
```
