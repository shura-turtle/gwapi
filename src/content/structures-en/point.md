---
name: POINT
header: windef.h (Windows.h)
summary: >-
  A single coordinate — x, y.
related: [GetCursorPos, ClientToScreen, ScreenToClient]
last_updated: "2026-12-31"
---

Used for mouse position (GetCursorPos), MSG.pt, and more.

## Definition

```c
typedef struct tagPOINT {
  LONG x;
  LONG y;
} POINT;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `x / y` | LONG | Horizontal / vertical coordinate |

## Pitfalls

- Multi-monitor: coordinates can be negative (monitor left of/above primary).
- Do not confuse with POINTS (the short version) — mouse coords in lParam use POINTS form.
