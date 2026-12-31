---
name: DispatchMessageW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Sends the received message to the WndProc of the relevant window. Only at this stage does your WndProc code actually run.
why_use: >-
  The last stage of the message loop. <b>GetMessageW takes it, TranslateMessage converts it, this one sends it</b> — without it, the WndProc would never be called.
related: [GetMessageW, TranslateMessage, DefWindowProcW]
pitfalls:
  - "Some messages such as `WM_TIMER` and `WM_QUIT` do not reach the WndProc. If you use a timer callback, this API is the one that calls the callback."
keywords: [dispatch message, DispatchMessageA, send to WndProc, message loop]
last_updated: "2026-12-30"
---

## Prototype

```c
LRESULT DispatchMessageW(
  const MSG *lpMsg
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpMsg | <span class="sal sal-in">[in]</span> | const MSG * | The message to send (obtained from GetMessageW) |




## Terms

| Term | Explanation |
|---|---|
| `LRESULT` | The answer number returned by a window procedure |

## Return value

The value the WndProc returned. Normally there is no need to check it.

## Example

```c
while (GetMessageW(&msg, NULL, 0, 0) > 0) {
    TranslateMessage(&msg);
    DispatchMessageW(&msg);   /* calls the WndProc */
}
```
