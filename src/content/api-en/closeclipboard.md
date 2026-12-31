---
name: CloseClipboard
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Closes the clipboard and releases it so other programs can use it.
why_use: >-
  Every OpenClipboard must end with this. <b>Forget it and copy/paste stops system-wide.</b>
related: [OpenClipboard, SetClipboardData, GetClipboardData]
pitfalls:
  - "Calling it without an open clipboard fails."
keywords: [close clipboard]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL CloseClipboard(void);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|

## Values

All the values used on this page are collected here — no need to look anywhere else.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `WM_CLIPBOARDUPDATE` | `0x031D` | Message on clipboard change |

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
SetClipboardData(CF_UNICODETEXT, hMem);
CloseClipboard();
```
