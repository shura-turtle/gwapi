---
name: MoveWindow
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Moves a window and changes its size. The simple form of SetWindowPos.
why_use: >-
  When only position and size change, there are no flags to think about. Most common when <b>resizing child controls</b>.
related: [SetWindowPos, ShowWindow, GetWindowRect]
pitfalls:
  - "X/Y are relative to the parent window's client area — for a top-level window, relative to the screen."
  - "With `bRepaint` as `FALSE`, stale pixels can be left behind."
keywords: [move window, resize, reposition]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL MoveWindow(
  HWND hWnd,
  int  X,
  int  Y,
  int  nWidth,
  int  nHeight,
  BOOL bRepaint
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | The window to move |
| X / Y | <span class="sal sal-in">[in]</span> | int | New position (top-left corner) |
| nWidth / nHeight | <span class="sal sal-in">[in]</span> | int | New width / height (pixels) |
| bRepaint | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` to repaint |

## Values

All the values used on this page are collected here — no need to look anywhere else.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `WM_MOVE` | `0x0003` | Message received after moving |
| `WM_SIZE` | `0x0005` | Message received after resizing |

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`hWnd`** — handle of the window. Where you get it: CreateWindowExW / FindWindowW. Required rights: only within the rights requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number matches, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HWND` | Handle of a window. Not the window itself — a number shown to Windows |
| `int` | 32-bit integer (can be negative) |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **NULL** | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

Non-zero on success, 0 on failure.

## Example

```c
MoveWindow(hwnd, 100, 100, 800, 600, TRUE);
```
