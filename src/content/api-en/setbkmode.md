---
name: SetBkMode
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Sets whether, when drawing text, the text background is filled with color (OPAQUE) or the picture behind is left visible (TRANSPARENT).
why_use: >-
  When putting text over a picture, <b>without TRANSPARENT a big white box will appear behind the text</b> — one of the most common GDI mistakes. It also affects the gaps in a hatch brush / dash pen.
related: [SetTextColor, TextOutW, DrawTextW]
pitfalls:
  - "With OPAQUE, the background color is the color set with SetBkColor."
  - "Saving the old mode you get back and restoring it is good practice."
keywords: [background mode, transparent background, transparent text]
last_updated: "2026-12-30"
---

## Prototype

```c
int SetBkMode(
  HDC hdc,
  int mode
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | DC |
| mode | <span class="sal sal-in">[in]</span> | int | TRANSPARENT or OPAQUE |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### mode values

| Name | Hex | Meaning |
|---|---|---|
| `TRANSPARENT` | `0x1 (1)` | Background is not filled — the picture behind is visible |
| `OPAQUE` | `0x2 (2)` | Background color is filled (default) |


## Terms

### Handle details

A handle is a handle given by Windows — not the object itself. On this page —

- **`hdc`** — device context handle
- **GDI objects must not be closed with CloseHandle** — a pen/brush/font/bitmap/region you created goes to DeleteObject, a DC you created goes to DeleteDC, and a DC obtained from GetDC/BeginPaint must be handed back with ReleaseDC/EndPaint. Do nothing to a stock object.
- **Types cannot be mixed** — passing a DC handle where a window is expected fails with an error. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HDC` | Handle of a device context — a document collecting the drawing surface (screen/memory/printer) + the current pen/brush/font/color settings |
| `HWND` | Handle of a window |
| `HGDIOBJ` | General handle type representing all GDI objects (pen/brush/font/bitmap/region) |
| `COLORREF` | Color value `0x00BBGGRR` — build it with `RGB(r,g,b)` |
| **NULL** | The value 0 meaning nothing |


## Return value

Returns the previous mode. On failure, 0.

## Example

```c
int oldMode = SetBkMode(hdc, TRANSPARENT);
TextOutW(hdc, 10, 10, L"On image", 8);
SetBkMode(hdc, oldMode);
```
