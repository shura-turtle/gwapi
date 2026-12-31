---
name: GetTextMetricsW
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Puts the measurements of the DC's current font — character height, average width, ascent/descent — into a TEXTMETRICW struct.
why_use: >-
  Needed for calculating line spacing, setting scroll amounts, and laying out — <b>measure and then draw, instead of guessing the font size</b>.
related: [CreateFontW, TextOutW, DrawTextW]
pitfalls:
  - "Call it only after selecting a font into the DC — otherwise you'll just get the default font's measurements."
  - "tmHeight = tmAscent + tmDescent; for line spacing use tmHeight + tmExternalLeading."
keywords: [text metrics, font measurements, text height, ascent descent]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetTextMetricsW(
  HDC           hdc,
  LPTEXTMETRICW lptm
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | The DC with the font in it |
| lptm | <span class="sal sal-out">[out]</span> | LPTEXTMETRICW | The struct the measurements go into |

## Values

**[Important TEXTMETRICW fields Values →](/gwapi/en/api/gettextmetricsw/values/)**

## Terms

### Handle details

A handle is a handle given by Windows — it is not the thing itself. On this page —

- **`hdc`** — a device context handle
- **GDI objects must not be closed with CloseHandle** — a pen/brush/font/bitmap/region you created goes to DeleteObject, a DC you created to DeleteDC, and a DC from GetDC/BeginPaint must be handed back with ReleaseDC/EndPaint. Do nothing to a stock object.
- **Types can't be mixed** — giving a DC handle where a window is expected fails with an error. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HDC` | A device context handle — a document bundling the place you draw (screen/memory/printer) + the current pen/brush/font/color settings |
| `HWND` | The handle of a window |
| `HGDIOBJ` | A generic handle type representing all GDI objects (pen/brush/font/bitmap/region) |
| `COLORREF` | A color value `0x00BBGGRR` — build it with `RGB(r,g,b)` |
| **NULL** | The value 0, meaning nothing |
| `TEXTMETRICW` | A struct bundling font measurements |

## Return value

Nonzero on success, 0 on failure.

## Example

```c
TEXTMETRICW tm;
GetTextMetricsW(hdc, &tm);
int lineHeight = tm.tmHeight + tm.tmExternalLeading;
TextOutW(hdc, 10, 10, L"line 1", 6);
TextOutW(hdc, 10, 10 + lineHeight, L"line 2", 6);
```
