---
title: "SendMessageW values"
api: "SendMessageW"
slug_ref: "sendmessagew"
---

All the values used on this page are collected here — no need to look elsewhere.

## Msg — the main WM_* messages

| Name | Hex | Meaning |
|---|---|---|
| `WM_NULL` | `0x0000` | Nothing |
| `WM_CREATE` | `0x0001` | The window was created |
| `WM_DESTROY` | `0x0002` | The window is about to be destroyed |
| `WM_MOVE` | `0x0003` | It moved |
| `WM_SIZE` | `0x0005` | The size changed |
| `WM_ACTIVATE` | `0x0006` | Focus changed |
| `WM_SETFOCUS` | `0x0007` | It got keyboard focus |
| `WM_KILLFOCUS` | `0x0008` | It lost keyboard focus |
| `WM_ENABLE` | `0x000A` | Enable/disable |
| `WM_SETTEXT` | `0x000C` | Set the text |
| `WM_GETTEXT` | `0x000D` | Get the text |
| `WM_GETTEXTLENGTH` | `0x000E` | Get the text length |
| `WM_PAINT` | `0x000F` | It needs to be redrawn |
| `WM_CLOSE` | `0x0010` | Told to close |
| `WM_QUERYENDSESSION` | `0x0011` | Asked whether the session can close |
| `WM_QUIT` | `0x0012` | The program must close |
| `WM_ERASEBKGND` | `0x0014` | Erase the background |
| `WM_SHOWWINDOW` | `0x0018` | Show/hide the window |
| `WM_ACTIVATEAPP` | `0x001C` | Program focus changed |
| `WM_SETCURSOR` | `0x0020` | Set the cursor |
| `WM_KEYDOWN` | `0x0100` | Key pressed |
| `WM_KEYUP` | `0x0101` | Key released |
| `WM_CHAR` | `0x0102` | Character typed |
| `WM_SYSKEYDOWN` | `0x0104` | Alt+key pressed |
| `WM_SYSKEYUP` | `0x0105` | Alt key released |
| `WM_INITDIALOG` | `0x0110` | Dialog starting |
| `WM_COMMAND` | `0x0111` | Menu/button |
| `WM_SYSCOMMAND` | `0x0112` | System command |
| `WM_TIMER` | `0x0113` | Timer expired |
| `WM_HSCROLL` | `0x0114` | Horizontal scroll |
| `WM_VSCROLL` | `0x0115` | Vertical scroll |
| `WM_MOUSEMOVE` | `0x0200` | Mouse moved |
| `WM_LBUTTONDOWN` | `0x0201` | Left button pressed |
| `WM_LBUTTONUP` | `0x0202` | Left button released |
| `WM_LBUTTONDBLCLK` | `0x0203` | Left button double-clicked |
| `WM_RBUTTONDOWN` | `0x0204` | Right button pressed |
| `WM_RBUTTONUP` | `0x0205` | Right button released |
| `WM_MBUTTONDOWN` | `0x0207` | Middle button pressed |
| `WM_MBUTTONUP` | `0x0208` | Middle button released |
| `WM_MOUSEWHEEL` | `0x020A` | Mouse wheel |
| `WM_USER` | `0x0400` | Start of your own messages |
| `WM_APP` | `0x8000` | Start of the program's own messages |

SendMessage returns only after the other window procedure finishes. PostMessage puts it in the queue and returns immediately.
