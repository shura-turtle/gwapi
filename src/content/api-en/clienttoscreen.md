---
name: ClientToScreen
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Converts a point inside a window (client area) into a point on the whole screen.
why_use: >-
  Showing a popup menu near a button needs screen coordinates. <b>Use this to convert client coordinates to screen coordinates.</b>
related: [ScreenToClient, TrackPopupMenu, GetWindowRect]
pitfalls:
  - "The POINT is overwritten in place (in/out) — the original value is lost."
  - "The client area is only the inside, without title bar and borders."
keywords: [convert coordinates, client to screen]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL ClientToScreen(
  HWND    hWnd,
  LPPOINT lpPoint
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | The window to base on |
| lpPoint | <span class="sal sal-inout">[in, out]</span> | LPPOINT | Pass a client point, get back a screen point |

## Values

All the values used on this page are collected here — no need to look anywhere else.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `WM_CONTEXTMENU` | `0x007B` | Right-click menu message — carries screen coordinates |

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`hWnd`** — handle of the window. Where you get it: CreateWindowExW / FindWindowW. Required rights: only within the rights requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number matches, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HWND` | Handle of a window. Not the window itself — a number shown to Windows |
| `LPPOINT` | Address of a `POINT` struct (x, y) |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **NULL** | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

Non-zero on success, 0 on failure.

## Example

```c
POINT pt = {0, 0};
ClientToScreen(hwnd, &pt); /* pt = screen position of window corner */
```
