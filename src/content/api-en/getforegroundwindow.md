---
name: GetForegroundWindow
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Gets the window the user is currently looking at, the one receiving keyboard input. The frontmost window on screen.
why_use: >-
  Used when you want to know 'what is the user using right now' — common in activity trackers, screenshot tools, and game overlays.
related: [SetForegroundWindow, FindWindowW, GetWindowThreadProcessId, GetWindowTextW]
pitfalls:
  - "It can return `NULL` while the desktop is clicked or windows are switching. Check before using it."
keywords: [foreground window, active window, frontmost window, current window]
last_updated: "2026-12-30"
---

## Prototype

```c
HWND GetForegroundWindow(void);
```

## Parameters

No parameters.





## Terms

| Term | Explanation |
|---|---|
| `HWND` | Handle of a window. Not the window itself — a number that refers to it in Windows |
| **NULL** | The value 0, meaning nothing / not provided. For a pointer, it points nowhere |

## Return value

The HWND of the frontmost window. `NULL` if there is none.

## Example

```c
HWND h = GetForegroundWindow();
WCHAR title[256];
if (h) GetWindowTextW(h, title, 256);
```
