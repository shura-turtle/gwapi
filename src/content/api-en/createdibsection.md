---
name: CreateDIBSection
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Creates a bitmap (DIB section) whose pixel memory you can read/write
  directly yourself — Windows returns the memory address.
why_use: >-
  The best way to change pixels one by one, fast — <b>hundreds of times
  faster than a SetPixel loop</b>. The foundation of image processing,
  games, and inspecting screenshot pixels.
related: [GetDIBits, SetDIBits, CreateCompatibleBitmap, SelectObject]
pitfalls:
  - "The pointer returned via ppvBits cannot be used after the bitmap is deleted."
  - "A negative height (-height) gives top-down storage (starting from the top) — easier to compute with than the usual bottom-up."
  - "Each row's byte count includes padding to a multiple of 4 (stride) — do not assume width*4 (though it works out at 32bpp)."
  - "With hSection NULL and offset 0, Windows manages the memory itself — the normal way to use it."
keywords: [dib section, direct pixels, raw bitmap, image processing]
last_updated: "2026-12-30"
---

## Prototype

```c
HBITMAP CreateDIBSection(
  HDC              hdc,
  const BITMAPINFO *pbmi,
  UINT             usage,
  VOID             **ppvBits,
  HANDLE           hSection,
  DWORD            offset
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HDC | Reference DC — can be NULL |
| pbmi | <span class="sal sal-in">[in]</span> | BITMAPINFO* | Description of size/color format |
| usage | <span class="sal sal-in">[in]</span> | UINT | DIB_RGB_COLORS (the usual value) |
| ppvBits | <span class="sal sal-out">[out]</span> | VOID** | Where the pixel memory address is returned |
| hSection | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HANDLE | File mapping — normally NULL |
| offset | <span class="sal sal-in">[in]</span> | DWORD | Offset within the section — normally 0 |

## Values

**[Important BITMAPINFOHEADER field values →](/gwapi/en/api/createdibsection/values/)**

## Terms

### Handle details

A handle is issued by Windows — it is not the object itself. On this page —

- **`hdc`** — a reference device context
- **`HBITMAP (return)`** — a DIB bitmap handle — delete it with DeleteObject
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

An HBITMAP on success, with the pixel memory address in ppvBits. `NULL` on failure.

## Example

```c
BITMAPINFO bmi = {0};
bmi.bmiHeader.biSize = sizeof(BITMAPINFOHEADER);
bmi.bmiHeader.biWidth = 320;
bmi.bmiHeader.biHeight = -240;   /* top-down */
bmi.bmiHeader.biPlanes = 1;
bmi.bmiHeader.biBitCount = 32;
bmi.bmiHeader.biCompression = BI_RGB;
DWORD *pixels = NULL;
HBITMAP bmp = CreateDIBSection(hdc, &bmi, DIB_RGB_COLORS,
                               (void**)&pixels, NULL, 0);
for (int i = 0; i < 320*240; i++)
    pixels[i] = 0x00FF0000;  /* BGRA memory: blue */
/* select into a mem DC and BitBlt it across */
```
