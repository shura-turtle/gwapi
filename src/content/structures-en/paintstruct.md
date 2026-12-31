---
name: PAINTSTRUCT
header: winuser.h (Windows.h)
summary: >-
  Filled by BeginPaint while handling WM_PAINT — says which area needs repainting.
related: [BeginPaint, EndPaint, InvalidateRect]
last_updated: "2026-12-31"
---

Used as a BeginPaint/EndPaint pair. Draw with hdc; rcPaint is the invalid region.

## Definition

```c
typedef struct tagPAINTSTRUCT {
  HDC  hdc;
  BOOL fErase;
  RECT rcPaint;
  BOOL fRestore;
  BOOL fIncUpdate;
  BYTE rgbReserved[32];
} PAINTSTRUCT;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `hdc` | HDC | Device context to draw with |
| `fErase` | BOOL | Whether the background must be erased |
| `rcPaint` | RECT | The area to repaint |

## Pitfalls

- Skip BeginPaint/EndPaint in WM_PAINT and Windows keeps resending WM_PAINT forever.
- fRestore/fIncUpdate/rgbReserved are for the system — leave them alone.
