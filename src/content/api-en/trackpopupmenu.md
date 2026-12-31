---
name: TrackPopupMenu
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Shows a popup menu at a screen position and waits for the user's choice. The core right-click menu API.
why_use: >-
  The only way to show a context menu. <b>With `TPM_RETURNCMD` you get the chosen ID directly</b> — no need to wait for WM_COMMAND.
related: [CreatePopupMenu, AppendMenuW, ClientToScreen]
pitfalls:
  - "Call SetForegroundWindow before showing, or the menu may not close when clicking elsewhere."
  - "The position is in screen coordinates — convert client coordinates with ClientToScreen first."
keywords: [show popup menu, context menu, TPM_RETURNCMD]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL TrackPopupMenu(
  HMENU      hMenu,
  UINT       uFlags,
  int        x,
  int        y,
  int        nReserved,
  HWND       hWnd,
  const RECT* prcRect
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hMenu | <span class="sal sal-in">[in]</span> | HMENU | The popup menu to show |
| uFlags | <span class="sal sal-in">[in]</span> | UINT | Alignment and behavior, e.g. `TPM_LEFTALIGN`, `TPM_RETURNCMD` |
| x / y | <span class="sal sal-in">[in]</span> | int | Screen position to show at |
| nReserved | <span class="sal sal-in">[in]</span> | int | Always pass 0 |
| hWnd | <span class="sal sal-in">[in]</span> | HWND | Owner window — `WM_COMMAND` goes here |
| prcRect | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPRECT | Area where clicks do not dismiss the menu. Usually `NULL` |

## Values

**[uFlags (TPM_*) Values →](/gwapi/en/api/trackpopupmenu/values/)**

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`hMenu`** — handle of the menu. Where you get it: CreateMenu / CreatePopupMenu / LoadMenuW. Required rights: only within the rights requested when it was opened.
- **`hWnd`** — handle of the window. Where you get it: CreateWindowExW / FindWindowW. Required rights: only within the rights requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number matches, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HMENU` | Handle of a menu |
| `UINT` | 32-bit unsigned integer |
| `int` | 32-bit integer (can be negative) |
| `HWND` | Handle of a window. Not the window itself — a number shown to Windows |
| `LPRECT` | Address of a `RECT` struct (left, top, right, bottom) |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **NULL** | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

With `TPM_RETURNCMD`, the chosen ID (0 if dismissed). Without it, non-zero on success.

## Example

```c
SetForegroundWindow(hwnd);
int cmd = TrackPopupMenu(pop, TPM_RETURNCMD | TPM_RIGHTBUTTON,
                         x, y, 0, hwnd, NULL);
if (cmd == ID_COPY) { /* Copy chosen */ }
```
