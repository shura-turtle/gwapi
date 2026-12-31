---
name: PatBlt
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Fills a rectangle with the current brush pattern (or inverts it / makes it white/black) — no source image is needed.
why_use: >-
  Easier than BitBlt for clearing a background or filling a rectangle — <b>clearing a bitmap with WHITENESS/BLACKNESS is the most common use</b>.
related: [BitBlt, CreateSolidBrush, FillRect]
pitfalls:
  - "PATCOPY fills with the brush color in the DC."
  - "Of the ROPs, only the few involving just pattern/destination make sense (PATCOPY, PATINVERT, DSTINVERT, BLACKNESS, WHITENESS)."
keywords: [patblt, fill rectangle, clear background, whiteness]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL PatBlt(
  HDC   hdc,
  int   x,
  int   y,
  int   w,
  int   h,
  DWORD rop
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | The DC to fill |
| x, y | <span class="sal sal-in">[in]</span> | int | Top-left corner |
| w, h | <span class="sal sal-in">[in]</span> | int | Width/height |
| rop | <span class="sal sal-in">[in]</span> | DWORD | PATCOPY / WHITENESS, etc. |

## Values

**[ROP code Values →](/gwapi/en/api/patblt/values/)**

## Terms

### Handle details

A handle is a value Windows gives you — it is not the object itself. On this page —

- **`hdc`** — a device context handle
- **Do not close GDI objects with CloseHandle** — DeleteObject for a pen/brush/font/bitmap/region you created, DeleteDC for a DC you created, and return a DC from GetDC/BeginPaint with ReleaseDC/EndPaint. Do nothing to stock objects.
- **Types cannot be mixed** — passing a DC handle where a window handle is expected fails with an error. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HDC` | A device context handle — the place you draw (screen/memory/printer) plus the current pen/brush/font/color settings, all in one record |
| `HWND` | A handle to a window |
| `HGDIOBJ` | The generic handle type representing all GDI objects (pen/brush/font/bitmap/region) |
| `COLORREF` | A color value `0x00BBGGRR` — build it with `RGB(r,g,b)` |
| **NULL** | The value 0, meaning nothing |


## Return value

Non-zero on success, 0 on failure.

## Example

```c
PatBlt(mem, 0, 0, 800, 600, WHITENESS); /* clear to white */
HBRUSH br = CreateSolidBrush(RGB(0, 120, 215));
HGDIOBJ old = SelectObject(hdc, br);
PatBlt(hdc, 10, 10, 100, 50, PATCOPY);
SelectObject(hdc, old);
DeleteObject(br);
```
