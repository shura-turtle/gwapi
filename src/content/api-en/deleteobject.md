---
name: DeleteObject
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Deletes a pen / brush / font / bitmap / region / palette you created and releases the memory.
why_use: >-
  GDI objects are limited per process (normally 10,000) — <b>if you keep creating them without deleting, one day you will no longer be able to create any and windows will render broken</b>. Whoever created it deletes it.
related: [SelectObject, CreateSolidBrush, CreatePen, DeleteDC, GetStockObject]
pitfalls:
  - "You cannot delete an object that is still selected into a DC — put the old one back first, then delete."
  - "There is no need to delete a stock object obtained from GetStockObject (even if you do, Windows ignores it)."
  - "You cannot delete it with CloseHandle — a GDI object is not a kernel handle."
keywords: [delete object, gdi leak, delete pen, delete brush, delete font]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL DeleteObject(
  HGDIOBJ ho
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ho | <span class="sal sal-in">[in]</span> | HGDIOBJ | The pen/brush/font/bitmap/region/palette to delete |

## Terms

### Handle details

A handle is a handle given out by Windows — it is not the object itself. On this page —

- **`ho`** — the GDI object handle to delete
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

Nonzero on success. 0 on failure — the object may still be inside a DC.

## Example

```c
HBRUSH br = CreateSolidBrush(RGB(0,128,255));
HGDIOBJ old = SelectObject(hdc, br);
Ellipse(hdc, 0, 0, 100, 100);
SelectObject(hdc, old);
DeleteObject(br);   /* only at this stage can it be deleted */
```
