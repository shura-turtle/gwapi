---
title: "SetWindowPos values"
api: "SetWindowPos"
slug_ref: "setwindowpos"
---

All the values used on this page are collected here — no need to look anywhere else.

## hWndInsertAfter — stacking order

| Name | Hex | Meaning |
|---|---|---|
| `HWND_TOP` | `0` | Bring to top (within its group) |
| `HWND_BOTTOM` | `1` | Send to bottom |
| `HWND_TOPMOST` | `-1` | Stay always on top (make topmost) |
| `HWND_NOTOPMOST` | `-2` | Remove topmost, back to normal |

## uFlags (SWP_*) — what to change

| Name | Hex | Meaning |
|---|---|---|
| `SWP_NOSIZE` | `0x0001` | Do not change size (ignore cx/cy) |
| `SWP_NOMOVE` | `0x0002` | Do not move (ignore X/Y) |
| `SWP_NOZORDER` | `0x0004` | Do not change stacking order |
| `SWP_NOREDRAW` | `0x0008` | Do not redraw |
| `SWP_NOACTIVATE` | `0x0010` | Do not activate / take focus |
| `SWP_FRAMECHANGED` | `0x0020` | Frame style changed, send `WM_NCCALCSIZE` |
| `SWP_SHOWWINDOW` | `0x0040` | Show the window |
| `SWP_HIDEWINDOW` | `0x0080` | Hide the window |
| `SWP_NOCOPYBITS` | `0x0100` | Do not copy client-area pixels |
| `SWP_NOOWNERZORDER` | `0x0200` | Do not change owner window order |
| `SWP_NOSENDCHANGING` | `0x0400` | Do not send `WM_WINDOWPOSCHANGING` |
| `SWP_DEFERERASE` | `0x2000` | Defer `WM_SYNCPAINT` |
| `SWP_ASYNCWINDOWPOS` | `0x4000` | Post to another thread's window without waiting |

