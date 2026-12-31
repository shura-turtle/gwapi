---
name: CreatePopupMenu
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Creates an empty popup (context) menu — the kind that appears on right-click.
why_use: >-
  For a context menu: create with this, fill with AppendMenuW, <b>show with TrackPopupMenu</b> — three steps.
related: [TrackPopupMenu, AppendMenuW, CreateMenu, DestroyMenu]
pitfalls:
  - "Destroy the menu after showing it, or menu handles pile up."
keywords: [popup menu, context menu, right-click menu]
last_updated: "2026-12-31"
---

## Prototype

```c
HMENU CreatePopupMenu(void);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|

## Values

All the values used on this page are collected here — no need to look anywhere else.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `WM_CONTEXTMENU` | `0x007B` | Message received on right-click |

## Terms

| Term | Explanation |
|---|---|
| `HMENU` | Handle of a menu |
| **NULL** | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

Menu handle on success, `NULL` on failure.

## Example

```c
HMENU pop = CreatePopupMenu();
AppendMenuW(pop, MF_STRING, ID_COPY, L"Copy");
TrackPopupMenu(pop, TPM_RIGHTBUTTON, x, y, 0, hwnd, NULL);
DestroyMenu(pop);
```
