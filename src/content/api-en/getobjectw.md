---
name: GetObjectW
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Extracts a GDI object's information (bitmap size, pen color, font details) into a struct.
why_use: >-
  Used when you don't know a bitmap's width/height, or when checking what a font is — <b>the struct differs by object type</b> (BITMAP / LOGPEN / LOGBRUSH / LOGFONTW).
related: [CreateCompatibleBitmap, GetDIBits, SelectObject]
pitfalls:
  - "It fails if the buffer size is wrong — you can call it first with pv NULL, cb 0 to ask the size needed."
  - "You can't get DC/region information with this."
keywords: [get object, bitmap size, object info]
last_updated: "2026-12-30"
---

## Prototype

```c
int GetObjectW(
  HANDLE h,
  int    c,
  LPVOID pv
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| h | <span class="sal sal-in">[in]</span> | HANDLE | GDI object handle |
| c | <span class="sal sal-in">[in]</span> | int | Buffer size in bytes |
| pv | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | The struct the info goes into — if NULL, returns the size needed |

## Values

**[Struct by object type, object type Values →](/gwapi/en/api/getobjectw/values/)**

## Terms

### Handle details

A handle is a handle given by Windows — it is not the thing itself. On this page —

- **`h`** — a GDI object handle (pen/brush/font/bitmap)
- **GDI objects must not be closed with CloseHandle** — a pen/brush/font/bitmap/region you created goes to DeleteObject, a DC you created to DeleteDC, and a DC from GetDC/BeginPaint must be handed back with ReleaseDC/EndPaint. Do nothing to a stock object.
- **Types can't be mixed** — giving a DC handle where a window is expected fails with an error. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HDC` | A device context handle — a document bundling the place you draw (screen/memory/printer) + the current pen/brush/font/color settings |
| `HWND` | The handle of a window |
| `HGDIOBJ` | A generic handle type representing all GDI objects (pen/brush/font/bitmap/region) |
| `COLORREF` | A color value `0x00BBGGRR` — build it with `RGB(r,g,b)` |
| **NULL** | The value 0, meaning nothing |

## Return value

The number of bytes put in. If pv is NULL, the buffer size needed. 0 on failure.

## Example

```c
BITMAP bm;
GetObjectW(bmp, sizeof(bm), &bm);
/* bm.bmWidth, bm.bmHeight are ready to use */
```
