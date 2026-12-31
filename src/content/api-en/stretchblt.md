---
name: StretchBlt
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Copies pixels like BitBlt but changing the size as it copies — to display an image enlarged/shrunk.
why_use: >-
  Used to show thumbnails and stretch an image to fit a window. <b>For good quality, call SetStretchBltMode(hdc, HALFTONE) first</b>.
related: [BitBlt, PatBlt, CreateCompatibleBitmap]
pitfalls:
  - "Shrinking in the normal mode (COLORONCOLOR) loses pixels and looks rough — HALFTONE is smooth but slow, and MSDN says to call SetBrushOrgEx afterwards."
  - "Giving a negative source width/height mirrors the image — useful if you want that deliberately."
keywords: [stretch blt, enlarge image, shrink image, thumbnail, resize image]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL StretchBlt(
  HDC   hdcDest,
  int   xDest,
  int   yDest,
  int   wDest,
  int   hDest,
  HDC   hdcSrc,
  int   xSrc,
  int   ySrc,
  int   wSrc,
  int   hSrc,
  DWORD rop
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdcDest | <span class="sal sal-in">[in]</span> | HDC | The receiving DC |
| xDest, yDest | <span class="sal sal-in">[in]</span> | int | Corner on the receiving side |
| wDest, hDest | <span class="sal sal-in">[in]</span> | int | Size on the receiving side |
| hdcSrc | <span class="sal sal-in">[in]</span> | HDC | Source DC |
| xSrc, ySrc | <span class="sal sal-in">[in]</span> | int | Corner on the source side |
| wSrc, hSrc | <span class="sal sal-in">[in]</span> | int | Source size — if different from dest, it stretches/shrinks |
| rop | <span class="sal sal-in">[in]</span> | DWORD | Combining method — normally SRCCOPY |

## Values

**[ROP code, Stretch mode Values →](/gwapi/en/api/stretchblt/values/)**

## Terms

### Handle details

A handle is a handle issued by Windows — it is not the object itself. On this page —

- **`hdcDest / hdcSrc`** — receiving / source DC handles
- **GDI objects must not be closed with CloseHandle** — a pen/brush/font/bitmap/region you created goes to DeleteObject, a DC you created to DeleteDC, and a DC from GetDC/BeginPaint must be returned with ReleaseDC/EndPaint. Do nothing to stock objects.
- **Types cannot be mixed** — passing a DC handle where a window handle is expected fails with an error. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HDC` | Handle of a device context — a document collecting the drawing surface (screen/memory/printer) + the current pen/brush/font/color settings |
| `HWND` | Handle of a window |
| `HGDIOBJ` | The generic handle type representing all GDI objects (pen/brush/font/bitmap/region) |
| `COLORREF` | Color value `0x00BBGGRR` — build with `RGB(r,g,b)` |
| **NULL** | The value 0, meaning nothing |


## Return value

On success nonzero; 0 on failure.

## Example

```c
SetStretchBltMode(hdc, HALFTONE);
/* an 800x600 image as a 200x150 thumbnail */
StretchBlt(hdc, 0, 0, 200, 150, mem, 0, 0, 800, 600, SRCCOPY);
```
