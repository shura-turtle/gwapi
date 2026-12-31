---
name: MSG
header: winuser.h (Windows.h)
summary: >-
  One window message — filled by GetMessageW/PeekMessageW.
related: [GetMessageW, PeekMessageW, DispatchMessageW, PostMessageW]
last_updated: "2026-12-31"
---

Message-loop struct. TranslateMessage + DispatchMessageW → window procedure.

## Definition

```c
typedef struct tagMSG {
  HWND   hwnd;
  UINT   message;
  WPARAM wParam;
  LPARAM lParam;
  DWORD  time;
  POINT  pt;
#ifdef _MAC
  DWORD  lPrivate;  // only in the real header under _MAC; MSDN lists it, do not use
#endif
} MSG;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `hwnd` | HWND | Target window — NULL for thread messages |
| `message` | UINT | WM_PAINT / WM_KEYDOWN, etc. |
| `wParam / lParam` | WPARAM / LPARAM | Meaning depends on the message |
| `time / pt` | DWORD / POINT | When it happened / mouse position |

## Pitfalls

- GetMessageW: 0 on WM_QUIT (exit loop), -1 on error — unchecked, spins forever.
- lPrivate only exists in the real winuser.h under `#ifdef _MAC` (MSDN still lists it) — do not use it.
