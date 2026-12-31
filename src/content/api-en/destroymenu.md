---
name: DestroyMenu
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Destroys a menu and its sub-menus.
why_use: >-
  Destroy popup menus after showing them. <b>Otherwise menu handles pile up and resources run out.</b>
related: [CreateMenu, CreatePopupMenu, TrackPopupMenu]
pitfalls:
  - "Do not destroy a menu attached to a window — Windows destroys it when the window closes. Destroying an attached menu leaves the window without one."
keywords: [destroy menu, free menu]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL DestroyMenu(
  HMENU hMenu
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hMenu | <span class="sal sal-in">[in]</span> | HMENU | The menu to destroy |

## Values

All the values used on this page are collected here — no need to look anywhere else.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `WM_DESTROY` | `0x0002` | Message received just before a window is destroyed |

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`hMenu`** — handle of the menu. Where you get it: CreateMenu / CreatePopupMenu / LoadMenuW. Required rights: only within the rights requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number matches, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HMENU` | Handle of a menu |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **NULL** | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

Non-zero on success, 0 on failure.

## Example

```c
TrackPopupMenu(pop, TPM_RIGHTBUTTON, x, y, 0, hwnd, NULL);
DestroyMenu(pop);
```
