---
name: GetDIBits
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Copies the pixels from a bitmap into your own buffer — you can specify which format you want them in.
why_use: >-
  Used to save a screenshot to a file, inspect pixels, or convert an image to another format. <b>Call it first with a NULL buffer to learn the required size/details first</b>.
related: [SetDIBits, CreateDIBSection, BitBlt]
pitfalls:
  - "It fails if the bitmap is still selected into a DC — deselect it first."
  - "A positive biHeight means the rows are stored bottom-up — the usual reason an image comes out upside down."
  - "Each scan line includes 4-byte padding."
keywords: [get dibits, extract pixels, save screenshot, read bitmap]
last_updated: "2026-12-30"
---

## Prototype

```c
int GetDIBits(
  HDC          hdc,
  HBITMAP      hbm,
  UINT         start,
  UINT         cLines,
  LPVOID       lpvBits,
  LPBITMAPINFO lpbmi,
  UINT         usage
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | Reference DC |
| hbm | <span class="sal sal-in">[in]</span> | HBITMAP | Bitmap to read |
| start | <span class="sal sal-in">[in]</span> | UINT | Starting scan line |
| cLines | <span class="sal sal-in">[in]</span> | UINT | Number of scan lines |
| lpvBits | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | Buffer that receives the pixels — NULL means only fill in the details |
| lpbmi | <span class="sal sal-inout">[in, out]</span> | LPBITMAPINFO | Desired format (in) + complete details (out) |
| usage | <span class="sal sal-in">[in]</span> | UINT | DIB_RGB_COLORS |

## Values

All the values used on this page are collected here — no need to look elsewhere.

| Name | Hex | Meaning |
|---|---|---|
| `DIB_RGB_COLORS` | `0x0 (0)` | RGB color table |
| `DIB_PAL_COLORS` | `0x1 (1)` | Palette index |
| `BI_RGB` | `0x0 (0)` | Uncompressed |


## Terms

### Handle details

A handle is a handle issued by Windows — not the object itself. On this page —

- **`hdc`** — reference DC
- **`hbm`** — bitmap handle
- **GDI objects must not be closed with CloseHandle** — a pen/brush/font/bitmap/region you created goes to DeleteObject, a DC you created goes to DeleteDC, and a DC from GetDC/BeginPaint is returned with ReleaseDC/EndPaint. Do nothing with stock objects.
- **Types cannot be mixed** — passing a DC handle where a window is expected causes an error. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HDC` | Handle of a device context — the drawing surface (screen/memory/printer) plus the current pen/brush/font/color settings, kept together |
| `HWND` | Handle of a window |
| `HGDIOBJ` | Generic handle type representing all GDI objects (pen/brush/font/bitmap/region) |
| `COLORREF` | Color value `0x00BBGGRR` — build it with `RGB(r,g,b)` |
| **NULL** | The value 0, meaning nothing |


## Return value

The number of scan lines copied. 0 on failure.

## Example

```c
BITMAPINFO bmi = {0};
bmi.bmiHeader.biSize = sizeof(BITMAPINFOHEADER);
GetDIBits(hdc, bmp, 0, 0, NULL, &bmi, DIB_RGB_COLORS); /* ask the size first */
bmi.bmiHeader.biBitCount = 32;
bmi.bmiHeader.biCompression = BI_RGB;
int h = abs(bmi.bmiHeader.biHeight);
BYTE *buf = malloc(bmi.bmiHeader.biWidth * h * 4);
GetDIBits(hdc, bmp, 0, h, buf, &bmi, DIB_RGB_COLORS);
```
