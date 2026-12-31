---
name: PostQuitMessage
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Puts a `WM_QUIT` message, meaning 'the program is closing', into your thread's queue. The message loop stops when it receives this.
why_use: >-
  When the main window closes, the program must close too. <b>Calling this inside `WM_DESTROY`</b> is the normal pattern — if you do not call it, the window disappears but the program keeps running in the background.
related: [GetMessageW, DestroyWindow, DefWindowProcW]
pitfalls:
  - "This only posts to your own thread. To close another program, send `WM_CLOSE` to its window."
keywords: [quit message, WM_QUIT, close program, exit]
last_updated: "2026-12-30"
---

## Prototype

```c
void PostQuitMessage(
  int nExitCode
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| nExitCode | <span class="sal sal-in">[in]</span> | int | The program's exit code. Normally 0. You get it back in `msg.wParam` after the GetMessageW loop |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### nExitCode

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x0` | Normal exit (becomes the wParam of WM_QUIT) |

## Terms

| Term | Explanation |
|---|---|
| `int` | A 32-bit integer (can be negative) |

## Return value

No return value (void).

## Example

```c
case WM_DESTROY:
    PostQuitMessage(0);   /* tell the loop to stop */
    return 0;
```
