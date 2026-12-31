---
name: CreateMenu
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Creates a new empty menu. Used for the menu bar at the top of a window.
why_use: >-
  When building a menu <b>from code instead of a resource file</b>, start here, then add items with AppendMenuW.
related: [AppendMenuW, CreatePopupMenu, DestroyMenu, TrackPopupMenu]
pitfalls:
  - "Once attached to a window, Windows destroys the menu when the window closes. If never attached, destroy it yourself with DestroyMenu."
keywords: [create menu, menu bar]
last_updated: "2026-12-31"
---

## Prototype

```c
HMENU CreateMenu(void);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|

## Values

All the values used on this page are collected here — no need to look anywhere else.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `WM_COMMAND` | `0x0111` | Message when a menu item is chosen (carries the ID) |

## Terms

| Term | Explanation |
|---|---|
| `HMENU` | Handle of a menu |
| **NULL** | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

Menu handle on success, `NULL` on failure.

## Example

```c
HMENU menu = CreateMenu();
AppendMenuW(menu, MF_STRING, ID_FILE_EXIT, L"Exit");
SetMenu(hwnd, menu);
```
