---
title: "GetMessageW values"
api: "GetMessageW"
slug_ref: "getmessagew"
---

All the values used on this page are collected here — no need to look elsewhere.

## Return value

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x0` | Got WM_QUIT — the program must close |
| `-1` | `0xFFFFFFFF` | Failed (invalid hwnd, etc.) |
| `non-zero` | `—` | Got a message |

## Main WM_* messages

| Name | Hex | Meaning |
|---|---|---|
| `WM_NULL` | `0x0000` | Nothing |
| `WM_CREATE` | `0x0001` | Window created |
| `WM_DESTROY` | `0x0002` | Window is about to be destroyed |
| `WM_MOVE` | `0x0003` | Moved |
| `WM_SIZE` | `0x0005` | Size changed |
| `WM_ACTIVATE` | `0x0006` | Focus gained/lost |
| `WM_SETFOCUS` | `0x0007` | Keyboard focus gained |
| `WM_KILLFOCUS` | `0x0008` | Keyboard focus lost |
| `WM_ENABLE` | `0x000A` | Enable/disable changed |
| `WM_SETTEXT` | `0x000C` | Set text |
| `WM_GETTEXT` | `0x000D` | Get text |
| `WM_PAINT` | `0x000F` | Must repaint |
| `WM_CLOSE` | `0x0010` | Request to close |
| `WM_QUIT` | `0x0012` | Program must close |
| `WM_ERASEBKGND` | `0x0014` | Background must be erased |
| `WM_SHOWWINDOW` | `0x0018` | Window shown/hidden |
| `WM_ACTIVATEAPP` | `0x001C` | Program focus changed |
| `WM_SETCURSOR` | `0x0020` | Cursor must be set |
| `WM_KEYDOWN` | `0x0100` | Key pressed |
| `WM_KEYUP` | `0x0101` | Key released |
| `WM_CHAR` | `0x0102` | Character typed |
| `WM_SYSKEYDOWN` | `0x0104` | Key pressed with Alt |
| `WM_SYSKEYUP` | `0x0105` | Alt key released |
| `WM_INITDIALOG` | `0x0110` | Dialog started |
| `WM_COMMAND` | `0x0111` | Menu/button clicked |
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
| `WM_MOUSEWHEEL` | `0x020A` | Mouse wheel turned |
| `WM_USER` | `0x0400` | Start of custom messages |
| `WM_APP` | `0x8000` | Start of program-defined messages |
