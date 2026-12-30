---
title: "What is Message Queue"
description: "A message queue is the mailbox every thread with a window has. Every event — a click, a key press, a window move — arrives in the box as a message, and the thread takes them out one by one."
---

**A message queue is the mailbox every thread with a window has.** A click, a key press, a window move — every event arrives in this box as a message, and the thread takes them out and reads them one by one.

## The mailbox example

Letters line up in the box. You take one out, read it, do what it asks, then take out the next — this is called the **message loop**. Leave the letters unread and the box fills up, and the program turns "Not Responding."

## The shape of a message loop

```c
MSG msg;
while (GetMessageW(&msg, NULL, 0, 0)) {   // take a letter from the box (wait if there is none)
    TranslateMessage(&msg);                // turn a key into a character
    DispatchMessageW(&msg);                // send it to the relevant WndProc
}
```

## Message examples

| Message | Meaning |
|---|---|
| WM_LBUTTONDOWN | The left mouse button was pressed |
| WM_KEYDOWN | A keyboard key was pressed |
| WM_PAINT | The window needs to be redrawn |
| WM_CLOSE | A request to close the window has arrived |
| WM_QUIT | Stop the program — exit the loop |
| WM_TIMER | The timer's time has come |

## PostMessage vs SendMessage

| | PostMessage | SendMessage |
|---|---|---|
| How it works | Drops it in the box and comes back | Goes and says it directly, then waits for the answer |
| Does it wait? | No | It only comes back once the other side has done the work |

## Things to know

- Only the thread that created a window receives that window's messages.
- Doing long work inside the message loop makes the window stutter and go Not Responding — send long work to another thread.
- GetMessage waits when there is no message (it doesn't burn CPU); PeekMessage just looks without waiting.

## Related APIs

[GetMessageW](/gwapi/en/api/getmessagew/) · [DispatchMessageW](/gwapi/en/api/dispatchmessagew/) · [PostMessageW](/gwapi/en/api/postmessagew/) · [SendMessageW](/gwapi/en/api/sendmessagew/) · [What is a Window](/gwapi/en/guides/what-is-a-window/)
