---
name: WNDCLASSEXW
header: winuser.h (Windows.h)
summary: >-
  Struct to register a window class — passed to RegisterClassExW.
related: [RegisterClassExW, CreateWindowExW, DefWindowProcW]
last_updated: "2026-12-31"
---

Before creating a window you register its class — window procedure, icon, cursor, background brush, and so on.

## Definition

```c
typedef struct tagWNDCLASSEXW {
  UINT      cbSize;
  UINT      style;
  WNDPROC   lpfnWndProc;
  int       cbClsExtra;
  int       cbWndExtra;
  HINSTANCE hInstance;
  HICON     hIcon;
  HCURSOR   hCursor;
  HBRUSH    hbrBackground;
  LPCWSTR   lpszMenuName;
  LPCWSTR   lpszClassName;
  HICON     hIconSm;
} WNDCLASSEXW;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `cbSize` | UINT | Set to sizeof(WNDCLASSEXW) |
| `style` | UINT | CS_HREDRAW / CS_VREDRAW / CS_DBLCLKS, etc. |
| `lpfnWndProc` | WNDPROC | The function that handles messages |
| `hInstance` | HINSTANCE | Module handle |
| `hbrBackground` | HBRUSH | Background brush — e.g. (HBRUSH)(COLOR_WINDOW+1) |
| `lpszClassName` | LPCWSTR | Class name — reused in CreateWindowExW |

## Pitfalls

- Forget cbSize and RegisterClassExW fails.
- A duplicate class name gives ERROR_CLASS_ALREADY_EXISTS — watch out in DLLs.
