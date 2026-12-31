---
name: TextOutW
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Draws one line of text starting at position (x,y) — the color comes from SetTextColor, the background from SetBkMode/SetBkColor, and the font from the font in the DC.
why_use: >-
  The most basic text-drawing API. <b>You must supply the character count yourself</b> (it is not NULL-terminated) — for Myanmar text you count UTF-16 code units; use lstrlenW.
related: [DrawTextW, SetTextColor, SetBkMode, CreateFontW, GetTextMetricsW]
pitfalls:
  - "cch is the character count — you cannot pass -1 (unlike DrawTextW)."
  - "To right-align or center the text you must change SetTextAlign; otherwise DrawTextW is easier."
  - "GDI can render Myanmar combining characters (complex script) incorrectly without Uniscribe."
keywords: [text out, draw text, write text]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL TextOutW(
  HDC     hdc,
  int     x,
  int     y,
  LPCWSTR lpString,
  int     cch
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | The DC to draw into |
| x, y | <span class="sal sal-in">[in]</span> | int | Where drawing starts (normally the top-left) |
| lpString | <span class="sal sal-in">[in]</span> | LPCWSTR | The text |
| cch | <span class="sal sal-in">[in]</span> | int | Character count |

## Values

**[Text alignment Values →](/gwapi/en/api/textoutw/values/)**

## Terms

### Handle details

A handle is something Windows hands you — it is not the object itself. On this page —

- **`hdc`** — a device context handle
- **Do not close GDI objects with CloseHandle** — a pen/brush/font/bitmap/region you created goes to DeleteObject, a DC you created goes to DeleteDC, and a DC from GetDC/BeginPaint is handed back with ReleaseDC/EndPaint. Do nothing to stock objects.
- **Types cannot be mixed** — passing a DC handle where a window is expected gives an error. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HDC` | Handle of a device context — the drawing surface (screen/memory/printer) plus the current pen/brush/font/color settings, kept together like a sheet of paper |
| `HWND` | Handle of a window |
| `HGDIOBJ` | The generic handle type representing all GDI objects (pen/brush/font/bitmap/region) |
| `COLORREF` | A color value `0x00BBGGRR` — build it with `RGB(r,g,b)` |
| **NULL** | The value 0, meaning nothing |
| `LPCWSTR` | Address of a Unicode string (read-only) |


## Return value

Non-zero on success, 0 on failure.

## Example

```c
SetTextColor(hdc, RGB(0, 0, 0));
SetBkMode(hdc, TRANSPARENT);
const wchar_t *s = L"Hello gwapi";
TextOutW(hdc, 10, 10, s, lstrlenW(s));
```
