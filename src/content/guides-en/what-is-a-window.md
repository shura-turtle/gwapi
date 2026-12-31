---
title: "What is a Window / HWND"
description: "Buttons and text boxes are small windows too. An HWND is a window's handle."
---

**A window is each on-screen rectangle** — buttons and text boxes are small windows too. **HWND** = a window's handle.

| Item | Meaning |
|---|---|
| HWND | A window's handle |
| Parent window | Big outer window |
| Child window | Button/text box inside |
| Message | Event sent to a window (click, key press) |

- Clicks/keys arrive as messages; read with GetMessageW.
- FindWindowW finds another app's window by name.
- HWND is not closed with CloseHandle — it ends when the window is destroyed.

## Related APIs

[FindWindowW](/gwapi/en/api/findwindoww/) · [CreateWindowExW](/gwapi/en/api/createwindowexw/) · [GetMessageW](/gwapi/en/api/getmessagew/)
