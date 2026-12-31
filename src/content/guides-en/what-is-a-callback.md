---
title: "What is a Callback"
description: "Give Windows your function's address; it calls you back when something happens."
---

**A callback: you give Windows your function's address, it calls it when something happens** — reverse of normal calling.

| Place | How it works |
|---|---|
| Window procedure | Click/key → Windows calls your WndProc |
| EnumWindows | Calls your callback per window found |
| SetWindowsHookEx | Calls on every keyboard/mouse event |
| Timer / APC | Calls when time comes / thread is free |

```c
BOOL CALLBACK MyCallback(HWND hwnd, LPARAM param) {
    return TRUE; // keep searching
}
EnumWindows(MyCallback, 0); // pass the function name
```

**CALLBACK** = calling convention. Windows does the calling, so the shape must match exactly or it crashes.

- No long work in a callback — caller waits; window stutters.
- Know which thread it runs on; some run on another thread.
- A function pointer is a variable holding a function's address.

## Related APIs

[EnumWindows](/gwapi/en/api/enumwindows/) · [SetWindowsHookExW](/gwapi/en/api/setwindowshookexw/) · [What is Message Queue](/gwapi/en/guides/what-is-a-message-queue/)
