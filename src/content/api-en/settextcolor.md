---
name: SetTextColor
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Sets the color of text drawn afterwards.
why_use: >-
  The way to change text color — the font carries no color; <b>the DC's setting decides</b>.
related: [SetBkMode, TextOutW, DrawTextW]
pitfalls:
  - "The background color is separate — set it with SetBkColor; not needed in TRANSPARENT mode."
  - "The old color is returned — you can save it and restore it."
keywords: [text color, text colour]
last_updated: "2026-12-30"
---

## Prototype

```c
COLORREF SetTextColor(
  HDC      hdc,
  COLORREF color
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | DC |
| color | <span class="sal sal-in">[in]</span> | COLORREF | Text color RGB(r,g,b) |

## Values

All values used on this page are collected here — no need to look elsewhere.

### COLORREF — color value

Built with the `RGB(r,g,b)` macro — the value is `0x00BBGGRR` (red is the lowest byte). For example `RGB(255,0,0)` = `0x000000FF` red, `RGB(0,0,255)` = `0x00FF0000` blue. Note the byte order is reversed compared with the HTML color `#RRGGBB`.


## Terms

### Handle details

A handle is a handle issued by Windows — it is not the object itself. On this page —

- **`hdc`** — device context handle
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

Returns the previous text color. `CLR_INVALID` on failure.

## Example

```c
COLORREF old = SetTextColor(hdc, RGB(200, 0, 0));
TextOutW(hdc, 10, 10, L"Red text", 8);
SetTextColor(hdc, old);
```
