---
name: CreateFontW
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Creates a new font with a specified size, weight (bold), slant, and font
  name. 14 parameters look scary, but most of them are just 0.
why_use: >-
  This is how you get your own UI text style — <b>a negative size means the
  exact character height, a positive size means the cell height</b>; that
  is the most important point. For Burmese text, give a Myanmar font name
  (for example Myanmar Text).
related: [SelectObject, DeleteObject, GetTextMetricsW, GetStockObject]
pitfalls:
  - "Negative cHeight = exact em height (the usual way, e.g. -16). 0 means the default size."
  - "If the requested font does not exist, Windows substitutes the closest one — no error, so you often only notice when it looks wrong."
  - "DeleteObject every font you create. Creating a new one on every WM_PAINT is slow — create once and keep it."
keywords: [create font, bold text, font size]
last_updated: "2026-12-30"
---

## Prototype

```c
HFONT CreateFontW(
  int     cHeight,
  int     cWidth,
  int     cEscapement,
  int     cOrientation,
  int     cWeight,
  DWORD   bItalic,
  DWORD   bUnderline,
  DWORD   bStrikeOut,
  DWORD   iCharSet,
  DWORD   iOutPrecision,
  DWORD   iClipPrecision,
  DWORD   iQuality,
  DWORD   iPitchAndFamily,
  LPCWSTR pszFaceName
);
```

## Parameters

| Parameter | Type | Meaning |
|---|---|---|
| cHeight | int | Height — negative means the exact character height |
| cWidth | int | Average width — 0 means automatic |
| cEscapement | int | Angle of the text line (degrees x10) |
| cOrientation | int | Angle of each character (x10) |
| cWeight | int | Weight FW_* (400 normal, 700 bold) |
| bItalic | DWORD | Italic or not |
| bUnderline | DWORD | Underline or not |
| bStrikeOut | DWORD | Strikethrough or not |
| iCharSet | DWORD | Charset — normally DEFAULT_CHARSET |
| iOutPrecision | DWORD | OUT_* — normally OUT_DEFAULT_PRECIS |
| iClipPrecision | DWORD | CLIP_* — normally CLIP_DEFAULT_PRECIS |
| iQuality | DWORD | Quality — CLEARTYPE_QUALITY is smooth |
| iPitchAndFamily | DWORD | Pitch | family — normally DEFAULT_PITCH | FF_DONTCARE |
| pszFaceName | LPCWSTR | Font name — e.g. L"Segoe UI", L"Myanmar Text" |

## Values

**[Weight, charset / quality / pitch-family values →](/gwapi/en/api/createfontw/values/)**

## Terms

### Handle details

A handle is issued by Windows — it is not the object itself. On this page —

- **`HFONT (return)`** — a font handle — delete it with DeleteObject
- **GDI objects must not be closed with CloseHandle** — DeleteObject for a pen/brush/font/bitmap/region you created, DeleteDC for a DC you created, ReleaseDC/EndPaint to return a DC from GetDC/BeginPaint. Do nothing to stock objects.
- **Types cannot be mixed** — passing a DC handle where a window is expected fails. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HDC` | Handle to a device context — the drawing surface (screen/memory/printer) plus the current pen/brush/font/color settings, bundled together |
| `HWND` | Handle to a window |
| `HGDIOBJ` | The generic handle type representing all GDI objects (pen/brush/font/bitmap/region) |
| `COLORREF` | A color value `0x00BBGGRR` — build it with `RGB(r,g,b)` |
| **NULL** | The value 0, meaning "nothing" |
| `HFONT` | A font handle |

## Return value

An HFONT on success, `NULL` on failure.

## Example

```c
HFONT font = CreateFontW(-20, 0, 0, 0, FW_BOLD, FALSE, FALSE, FALSE,
    DEFAULT_CHARSET, OUT_DEFAULT_PRECIS, CLIP_DEFAULT_PRECIS,
    CLEARTYPE_QUALITY, DEFAULT_PITCH | FF_SWISS, L"Segoe UI");
HGDIOBJ old = SelectObject(hdc, font);
TextOutW(hdc, 10, 10, L"Bold text", 9);
SelectObject(hdc, old);
DeleteObject(font);
```
