---
name: IsWindowVisible
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Checks whether a window is shown or hidden.
why_use: >-
  To toggle, you first need the current state. <b>If a parent is hidden, the child also reports not visible.</b>
related: [ShowWindow, EnableWindow, IsWindow]
pitfalls:
  - "Visible does not mean actually seen on screen — it may be under other windows or minimized."
keywords: [check visible, is shown, WS_VISIBLE]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL IsWindowVisible(
  HWND hWnd
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | The window to check |

## Values

All the values used on this page are collected here — no need to look anywhere else.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `WS_VISIBLE` | `0x10000000` | Style flag for the visible state |

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`hWnd`** — handle of the window. Where you get it: CreateWindowExW / FindWindowW. Required rights: only within the rights requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number matches, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HWND` | Handle of a window. Not the window itself — a number shown to Windows |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **NULL** | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

Non-zero if visible; 0 if hidden (or a parent is hidden).

## Example

```c
if (!IsWindowVisible(hwnd))
    ShowWindow(hwnd, SW_SHOW);
```
