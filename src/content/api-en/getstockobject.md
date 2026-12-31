---
name: GetStockObject
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Takes the pen/brush/font (stock objects) Windows already has ready — no need to create them, no need to delete them.
why_use: >-
  For basics like a white/black brush, a pen with no border, or the system font, this is <b>the fastest, leak-free way</b>.
related: [SelectObject, CreateSolidBrush, CreatePen, DeleteObject]
pitfalls:
  - "Don't DeleteObject a stock object."
  - "DC_BRUSH / DC_PEN are stock objects whose color can be changed — use them together with SetDCBrushColor/SetDCPenColor."
  - "DEFAULT_GUI_FONT is the dialog font; SYSTEM_FONT is the old-fashioned style."
keywords: [stock object, ready-made pen, null brush, system font]
last_updated: "2026-12-30"
---

## Prototype

```c
HGDIOBJ GetStockObject(
  int i
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| i | <span class="sal sal-in">[in]</span> | int | The type of stock object you want |

## Values

**[Stock object type Values →](/gwapi/en/api/getstockobject/values/)**

## Terms

### Handle details

A handle is a handle given by Windows — it is not the thing itself. On this page —

- **`HGDIOBJ (return)`** — a stock object handle — Windows is the owner, don't delete it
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

The HGDIOBJ of the stock object you asked for. `NULL` on failure.

## Example

```c
/* no border, white inside */
SelectObject(hdc, GetStockObject(NULL_PEN));
SelectObject(hdc, GetStockObject(WHITE_BRUSH));
Rectangle(hdc, 0, 0, 200, 100);
/* nothing to delete */
```
