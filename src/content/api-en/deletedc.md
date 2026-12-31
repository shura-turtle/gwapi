---
name: DeleteDC
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Deletes a DC you created yourself with CreateCompatibleDC / CreateDC.
why_use: >-
  Every time you create a memory DC you have to close it with this — <b>if you do not close it, you get a GDI handle leak and the bitmaps go along with it</b>. One obtained from GetDC, though, must be handed back with ReleaseDC; do not delete it with this.
related: [CreateCompatibleDC, ReleaseDC, BeginPaint]
pitfalls:
  - "You cannot DeleteDC a DC from GetDC/BeginPaint — use ReleaseDC/EndPaint."
  - "Your own bitmaps/pens selected into the DC must first be taken out and DeleteObject-ed separately — DeleteDC does not delete them for you."
keywords: [delete dc, close memory dc, delete dc]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL DeleteDC(
  HDC hdc
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | The DC to delete — it must be one you created yourself |

## Terms

### Handle details

A handle is a handle given out by Windows — it is not the object itself. On this page —

- **`hdc`** — the device context handle to delete
- **GDI objects must not be closed with CloseHandle** — a pen/brush/font/bitmap/region you created goes to DeleteObject, a DC you created goes to DeleteDC, and a DC obtained from GetDC/BeginPaint must be handed back with ReleaseDC/EndPaint. Do nothing to a stock object.
- **Types cannot be mixed** — passing a DC handle where a window is expected gives an error. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HDC` | A device context handle — a document gathering the drawing surface (screen/memory/printer) + the current pen/brush/font/color settings |
| `HWND` | The handle of a window |
| `HGDIOBJ` | A generic handle type representing all GDI objects (pen/brush/font/bitmap/region) |
| `COLORREF` | A color value `0x00BBGGRR` — build it with `RGB(r,g,b)` |
| **NULL** | The value 0, meaning nothing |

## Return value

Nonzero on success, 0 on failure.

## Example

```c
HDC mem = CreateCompatibleDC(hdc);
/* ... use it ... */
DeleteDC(mem);
```
