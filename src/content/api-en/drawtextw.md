---
name: DrawTextW
dll: user32.dll
header: winuser.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Draws text inside a rectangle, centered/right-aligned/word-wrapped. It is higher-level than TextOutW.
why_use: >-
  For UI text — button text, labels, paragraphs — this is the most commonly used. <b>You can also measure first with DT_CALCRECT and work out how much space is needed</b> (without drawing).
related: [TextOutW, FillRect, GetClientRect, SetTextColor]
pitfalls:
  - "If you give cchText as -1, it reads up to the NULL terminator."
  - "With DT_SINGLELINE, DT_VCENTER/DT_BOTTOM work; without it, it draws as many lines."
  - "It modifies lprc with DT_CALCRECT — give a copy so the original rectangle is not ruined."
  - "The & character becomes an underline shortcut — if you want to show it as literal text, add DT_NOPREFIX (or write &&)."
keywords: [draw text, center text, word wrap]
last_updated: "2026-12-30"
---

## Prototype

```c
int DrawTextW(
  HDC     hdc,
  LPCWSTR lpchText,
  int     cchText,
  LPRECT  lprc,
  UINT    format
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | The DC to draw on |
| lpchText | <span class="sal sal-in">[in]</span> | LPCWSTR | The text |
| cchText | <span class="sal sal-in">[in]</span> | int | The character count — -1 means up to NULL |
| lprc | <span class="sal sal-inout">[in, out]</span> | LPRECT | The rectangle to draw in |
| format | <span class="sal sal-in">[in]</span> | UINT | DT_* flags combined with \| |

## Values

**[format (DT_*) Values →](/gwapi/en/api/drawtextw/values/)**

## Terms

### Handle details

A handle is a handle given out by Windows — it is not the object itself. On this page —

- **`hdc`** — a device context handle
- **GDI objects must not be closed with CloseHandle** — a pen/brush/font/bitmap/region you created goes to DeleteObject, a DC you created goes to DeleteDC, and a DC obtained from GetDC/BeginPaint must be handed back with ReleaseDC/EndPaint. Do nothing to a stock object.
- **Types cannot be mixed** — passing a DC handle where a window is expected gives an error. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HDC` | A device context handle — a document gathering the drawing surface (screen/memory/printer) + the current pen/brush/font/color settings |
| `HWND` | The handle of a window |
| `HGDIOBJ` | A generic handle type representing all GDI objects (pen/brush/font/bitmap/region) |
| `COLORREF` | A color value `0x00BBGGRR` — build it with `RGB(r,g,b)` |
| **NULL** | The value 0, meaning nothing |
| `RECT` | A rectangular area — `left, top, right, bottom`. right/bottom are not included (exclusive) — the width is `right-left` |
| `LPRECT` | The address of a RECT — the API can both read and modify it |

## Return value

The height of the drawn text (pixels). With DT_CALCRECT it also returns the height and modifies lprc to the needed size. 0 on failure.

## Example

```c
RECT rc;
GetClientRect(hwnd, &rc);
DrawTextW(hdc, L"In the center", -1, &rc,
          DT_CENTER | DT_VCENTER | DT_SINGLELINE);
```
