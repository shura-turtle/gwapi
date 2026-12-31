---
name: AppendMenuW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Adds a new item (text, separator, sub-menu) to the end of a menu.
why_use: >-
  CreateMenu / CreatePopupMenu only give an empty menu. <b>This API adds the items.</b>
related: [CreateMenu, CreatePopupMenu, TrackPopupMenu]
pitfalls:
  - "With `MF_POPUP`, uIDNewItem is not an ID but the sub-menu handle."
  - "Items added after the menu is attached to a window may need DrawMenuBar to appear."
keywords: [add menu item, MF_STRING]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL AppendMenuW(
  HMENU   hMenu,
  UINT    uFlags,
  UINT_PTR uIDNewItem,
  LPCWSTR lpNewItem
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hMenu | <span class="sal sal-in">[in]</span> | HMENU | The menu to add to |
| uFlags | <span class="sal sal-in">[in]</span> | UINT | Item type and state, e.g. `MF_STRING`, `MF_SEPARATOR`, `MF_GRAYED` |
| uIDNewItem | <span class="sal sal-in">[in]</span> | UINT_PTR | ID sent back in `WM_COMMAND` when chosen. With `MF_POPUP`, the sub-menu handle |
| lpNewItem | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Text to show. `&` marks a shortcut letter (e.g. `L"&File"`) |

## Values

**[uFlags (MF_*) Values →](/gwapi/en/api/appendmenuw/values/)**

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`hMenu`** — handle of the menu. Where you get it: CreateMenu / CreatePopupMenu / LoadMenuW. Required rights: only within the rights requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number matches, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HMENU` | Handle of a menu |
| `UINT` | 32-bit unsigned integer |
| `UINT_PTR` | Unsigned integer the same size as a pointer |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **NULL** | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

Non-zero on success, 0 on failure.

## Example

```c
AppendMenuW(menu, MF_STRING, ID_OPEN, L"&Open");
AppendMenuW(menu, MF_SEPARATOR, 0, NULL);
AppendMenuW(menu, MF_STRING | MF_GRAYED, ID_SAVE, L"&Save");
```
