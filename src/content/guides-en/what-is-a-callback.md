---
title: "What is a Callback"
description: "A callback is handing someone your function's address and saying: when something happens, call this function back."
---

**A callback is handing someone your function's address and saying, "when something happens, call this function back."** Normally you call other people; a callback is the reverse — they call you back.

## The phone-number example

It's like ordering something at a shop and leaving your number: "call this phone when it arrives." You don't sit and wait; the shop calls when it's ready. A callback works the same way — Windows calls your function when the event happens.

## Where callbacks are used

| Place | How it works |
|---|---|
| Window procedure | When a click or key press happens, Windows calls your WndProc |
| EnumWindows | Every time it finds a window, it calls your callback |
| SetWindowsHookEx | It calls the callback on every keyboard/mouse event |
| Timer / APC | It calls when the time comes, or when the thread is free |

## What the shape looks like

```c
BOOL CALLBACK MyCallback(HWND hwnd, LPARAM param) {
    // you land here once for each window
    return TRUE; // keep searching
}
EnumWindows(MyCallback, 0); // you just pass the function name
```

**CALLBACK** is a calling convention — the agreement on how arguments are passed. Since Windows is the one doing the calling, the shape has to match exactly; if it doesn't, it crashes.

## Things to know

- Don't do long work inside a callback — the caller is stuck waiting, and for a window that means it stutters.
- Know which thread the callback runs on — some are called from a different thread.
- A function pointer is just a variable that holds a function's address.

## Related APIs

[EnumWindows](/gwapi/en/api/enumwindows/) · [SetWindowsHookExW](/gwapi/en/api/setwindowshookexw/) · [What is Message Queue](/gwapi/en/guides/what-is-a-message-queue/)
