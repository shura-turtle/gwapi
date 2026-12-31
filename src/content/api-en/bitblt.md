---
name: BitBlt
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Copies a rectangle of pixels from one place to another, as-is (or combined
  with an ROP). The basis of screen capture, double-buffer copying, and
  drawing sprites.
why_use: >-
  The fastest way to copy pixels — <b>a screenshot is just a BitBlt copy from
  the screen DC to a memory DC</b>. Changing the ROP code gives effects like
  mask/XOR.
related: [StretchBlt, PatBlt, CreateCompatibleDC, GetPixel]
pitfalls:
  - "A bitmap must be selected into the source DC before it can be copied."
  - "This cannot copy with a size change — use StretchBlt for that."
  - "To include layered/transparent windows, add CAPTUREBLT."
keywords: [bitblt, screenshot, copy pixels, screen capture, sprite]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL BitBlt(
  HDC   hdc,
  int   x,
  int   y,
  int   cx,
  int   cy,
  HDC   hdcSrc,
  int   x1,
  int   y1,
  DWORD rop
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | Destination DC |
| x, y | <span class="sal sal-in">[in]</span> | int | Top-left corner on the destination side |
| cx, cy | <span class="sal sal-in">[in]</span> | int | Width/height to copy |
| hdcSrc | <span class="sal sal-in">[in]</span> | HDC | Source DC |
| x1, y1 | <span class="sal sal-in">[in]</span> | int | Top-left corner on the source side |
| rop | <span class="sal sal-in">[in]</span> | DWORD | Combine method — normally SRCCOPY |

## Values

**[ROP code Values →](/gwapi/en/api/bitblt/values/)**

## Terms

### Handle details

A handle is given by Windows — it is not the object itself. On this page —

- **`hdc / hdcSrc`** — destination / source DC handles
- **GDI objects must not be closed with CloseHandle** — DeleteObject for a pen/brush/font/bitmap/region you created, DeleteDC for a DC you created, and return a DC from GetDC/BeginPaint with ReleaseDC/EndPaint. Do nothing to stock objects.
- **Types cannot be mixed** — passing a DC handle where a window is expected gives an error. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Meaning |
|---|---|
| `HDC` | Handle of a device context — a document bundling where you draw (screen/memory/printer) + the current pen/brush/font/color settings |
| `HWND` | Handle of a window |
| `HGDIOBJ` | Generic handle type representing all GDI objects (pen/brush/font/bitmap/region) |
| `COLORREF` | Color value `0x00BBGGRR` — build it with `RGB(r,g,b)` |
| **NULL** | The value 0 meaning "nothing" |

## Return value

Nonzero on success, 0 on failure.

## Example

```c
/* capture the whole screen */
HDC screen = GetDC(NULL);
HDC mem = CreateCompatibleDC(screen);
HBITMAP bmp = CreateCompatibleBitmap(screen, 1920, 1080);
HGDIOBJ old = SelectObject(mem, bmp);
BitBlt(mem, 0, 0, 1920, 1080, screen, 0, 0, SRCCOPY | CAPTUREBLT);
SelectObject(mem, old);
DeleteDC(mem); DeleteObject(bmp); ReleaseDC(NULL, screen);
```
