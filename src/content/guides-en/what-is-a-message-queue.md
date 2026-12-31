---
title: "What is Message Queue"
description: "Events arrive as messages in a queue; the thread reads them one by one."
---

**A message queue is the mailbox of every thread with a window.** Click, key press, window move — each event arrives as a message; the thread reads them one by one (**message loop**). Unread queue = "Not Responding".

```c
MSG msg;
while (GetMessageW(&msg, NULL, 0, 0)) {   // take next message (wait if none)
    TranslateMessage(&msg);                // key -> character
    DispatchMessageW(&msg);                // send to the WndProc
}
```

| Message | Meaning |
|---|---|
| WM_LBUTTONDOWN | Left mouse button pressed |
| WM_KEYDOWN | Keyboard key pressed |
| WM_PAINT | Window needs redraw |
| WM_CLOSE | Close request |
| WM_QUIT | Exit the loop |
| WM_TIMER | Timer fired |

| | PostMessage | SendMessage |
|---|---|---|
| How | Queues it, returns | Delivers directly, waits for answer |
| Waits? | No | Yes, until handled |

- Only the thread that created a window gets its messages.
- Long work in the loop = stutter / Not Responding. Use another thread.
- GetMessage waits when empty (no CPU burn); PeekMessage only looks.

## Related APIs

[GetMessageW](/gwapi/en/api/getmessagew/) · [DispatchMessageW](/gwapi/en/api/dispatchmessagew/) · [PostMessageW](/gwapi/en/api/postmessagew/) · [SendMessageW](/gwapi/en/api/sendmessagew/) · [What is a Window](/gwapi/en/guides/what-is-a-window/)
