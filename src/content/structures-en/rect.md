---
name: RECT
header: windef.h (Windows.h)
summary: >-
  A rectangle — left/top/right/bottom coordinates.
related: [GetWindowRect, GetClientRect, SetWindowPos]
last_updated: "2026-12-31"
---

Used everywhere for window position, client area, clip regions. right/bottom are exclusive — width = right - left.

## Definition

```c
typedef struct tagRECT {
  LONG left;
  LONG top;
  LONG right;
  LONG bottom;
} RECT;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `left / top` | LONG | Top-left corner |
| `right / bottom` | LONG | Bottom-right corner (exclusive) |

## Pitfalls

- right/bottom are exclusive — 0,0,100,100 is exactly 100×100 pixels.
- Know whether coordinates are screen or client — convert with ClientToScreen/ScreenToClient.
