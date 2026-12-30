---
title: "What is a Window / HWND"
description: "A window is each on-screen rectangle — buttons and text boxes are small windows too. An HWND is a window's handle."
---

**A window is each individual rectangle on the screen.** Buttons and text boxes are really small windows too. An HWND is each window's handle (a kind of handle).

## Think of it this way

Like a house and its rooms — the app window is the house, and the buttons inside are the rooms. The HWND is the room number: to send a message to a room, you give its number.

## Key points

| Item | Meaning |
|---|---|
| HWND | A window's handle |
| Parent window | The big outer window |
| Child window | A button or text box inside |
| Message | An event sent to a window (a click, a key press) |

## Good to know

- Clicks and key presses reach a window as messages — you read them with GetMessageW.
- With FindWindowW you can find another app's window by name.
- An HWND is not a handle you close with CloseHandle — when the window is destroyed, it simply stops existing.

## Related APIs

[FindWindowW](/gwapi/en/api/findwindoww/) · [CreateWindowExW](/gwapi/en/api/createwindowexw/) · [GetMessageW](/gwapi/en/api/getmessagew/)
