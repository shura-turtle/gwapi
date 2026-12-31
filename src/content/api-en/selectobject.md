---
name: SelectObject
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Puts a pen / brush / font / bitmap / region into a DC so that everything drawn afterwards is drawn with it. Returns the object that was there before.
why_use: >-
  The only way to swap drawing tools in GDI — <b>if you want to draw with a red pen, you must SelectObject first</b>. One DC can hold only one of each type.
related: [DeleteObject, CreateSolidBrush, CreatePen, CreateFontW, GetStockObject]
pitfalls:
  - "Save the old object you get back and put it back when done — otherwise you cannot DeleteObject your own object (deleting it while it is still in the DC fails)."
  - "When selecting a region, the return is not an object but a type number: SIMPLEREGION/COMPLEXREGION/NULLREGION."
  - "An object put into another thread's DC cannot be put into this DC."
keywords: [select object, change pen, change brush, change font, put bitmap]
last_updated: "2026-12-30"
---

## Prototype

```c
HGDIOBJ SelectObject(
  HDC     hdc,
  HGDIOBJ h
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | DC to draw with |
| h | <span class="sal sal-in">[in]</span> | HGDIOBJ | Pen/brush/font/bitmap/region to put in |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Values returned when selecting a region

| Name | Hex | Meaning |
|---|---|---|
| `NULLREGION` | `0x1 (1)` | Region is empty |
| `SIMPLEREGION` | `0x2 (2)` | A single rectangle |
| `COMPLEXREGION` | `0x3 (3)` | A complex shape |
| `ERROR` | `0x0 (0)` | Failed (for a region) |


## Terms

### Handle details

A handle is a handle given by Windows — not the object itself. On this page —

- **`hdc`** — device context handle
- **`h`** — handle of the GDI object to put in
- **GDI objects must not be closed with CloseHandle** — a pen/brush/font/bitmap/region you created goes to DeleteObject, a DC you created goes to DeleteDC, and a DC obtained from GetDC/BeginPaint must be handed back with ReleaseDC/EndPaint. Do nothing to a stock object.
- **Types cannot be mixed** — passing a DC handle where a window is expected fails with an error. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HDC` | Handle of a device context — a document collecting the drawing surface (screen/memory/printer) + the current pen/brush/font/color settings |
| `HWND` | Handle of a window |
| `HGDIOBJ` | General handle type representing all GDI objects (pen/brush/font/bitmap/region) |
| `COLORREF` | Color value `0x00BBGGRR` — build it with `RGB(r,g,b)` |
| **NULL** | The value 0 meaning nothing |
| `HPEN` / `HBRUSH` / `HFONT` | Pen / brush / font handle — all can be passed as HGDIOBJ |


## Return value

Returns the object of the same type that was previously in the DC — save it to put back later. On failure `NULL` (for a region, `ERROR` = 0).

## Example

```c
HPEN pen = CreatePen(PS_SOLID, 2, RGB(255,0,0));
HGDIOBJ oldPen = SelectObject(hdc, pen);
Rectangle(hdc, 10, 10, 110, 60);   /* red border */
SelectObject(hdc, oldPen);          /* put the old one back */
DeleteObject(pen);
```
