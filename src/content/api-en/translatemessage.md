---
name: TranslateMessage
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Turns a keyboard-press message into a character. For example, pressing Shift+A makes it produce an extra character message (`WM_CHAR`) for 'A'.
why_use: >-
  Not needed if you only care that a key was pressed, but <b>to capture typed text</b> this step must be in the message loop. Without it, text never gets into textboxes.
related: [GetMessageW, DispatchMessageW, PeekMessageW]
pitfalls:
  - "Call it before DispatchMessageW. If the order is reversed you get no `WM_CHAR`."
keywords: [translate message, WM_CHAR, keyboard, character conversion]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL TranslateMessage(
  const MSG *lpMsg
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpMsg | <span class="sal sal-in">[in]</span> | const MSG * | The message received from GetMessageW / PeekMessageW |




## Terms

| Term | Explanation |
|---|---|
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

Non-zero if it produced a character message, otherwise 0. Normally there is no need to check the return value.

## Example

```c
while (GetMessageW(&msg, NULL, 0, 0) > 0) {
    TranslateMessage(&msg);   /* WM_KEYDOWN -> WM_CHAR */
    DispatchMessageW(&msg);
}
```
