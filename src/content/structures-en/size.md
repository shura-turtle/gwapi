---
name: SIZE
header: windef.h (Windows.h)
summary: >-
  A size — cx (width), cy (height).
related: [GetTextExtentPoint32W, GetBitmapDimensionEx]
last_updated: "2026-12-31"
---

Used for text measurement (GetTextExtentPoint32W), bitmap sizes, and more.

## Definition

```c
typedef struct tagSIZE {
  LONG cx;
  LONG cy;
} SIZE;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `cx / cy` | LONG | Width / height |

## Pitfalls

- From a RECT, compute cx = right-left and cy = bottom-top yourself.
