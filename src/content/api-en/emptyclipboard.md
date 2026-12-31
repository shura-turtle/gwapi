---
name: EmptyClipboard
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Clears everything in the clipboard and makes your window its owner.
why_use: >-
  Before copying something new, clear the old. The order is <b>OpenClipboard, then EmptyClipboard, then SetClipboardData</b>.
related: [OpenClipboard, SetClipboardData, CloseClipboard]
pitfalls:
  - "It only works if OpenClipboard was given a window handle — opening with `NULL` makes it fail."
keywords: [empty clipboard, clear clipboard]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EmptyClipboard(void);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|

## Values

All the values used on this page are collected here — no need to look anywhere else.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `WM_DESTROYCLIPBOARD` | `0x0307` | Message the old owner gets — its data was cleared |

## Terms

| Term | Explanation |
|---|---|
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **NULL** | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

Non-zero on success, 0 on failure.

## Example

```c
OpenClipboard(hwnd);
EmptyClipboard();
/* SetClipboardData(...) */
CloseClipboard();
```
