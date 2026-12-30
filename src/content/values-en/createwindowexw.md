---
title: "CreateWindowExW values"
api: "CreateWindowExW"
slug_ref: "createwindowexw"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwStyle — all WS_* styles

| Name | Hex | Meaning |
|---|---|---|
| `WS_OVERLAPPED` | `0x00000000` | Normal window |
| `WS_POPUP` | `0x80000000` | Popup window (no border) |
| `WS_CHILD` | `0x40000000` | Child window |
| `WS_MINIMIZE` | `0x20000000` | Minimized |
| `WS_VISIBLE` | `0x10000000` | Visible |
| `WS_DISABLED` | `0x08000000` | Cannot be used (gray) |
| `WS_CLIPSIBLINGS` | `0x04000000` | Do not draw where sibling windows overlap |
| `WS_CLIPCHILDREN` | `0x02000000` | Do not draw over child window areas |
| `WS_MAXIMIZE` | `0x01000000` | Maximized |
| `WS_CAPTION` | `0x00C00000` | Has a title bar (WS_BORDER \| WS_DLGFRAME) |
| `WS_BORDER` | `0x00800000` | Has a border |
| `WS_DLGFRAME` | `0x00400000` | Dialog frame |
| `WS_VSCROLL` | `0x00200000` | Vertical scrollbar |
| `WS_HSCROLL` | `0x00100000` | Horizontal scrollbar |
| `WS_SYSMENU` | `0x00080000` | System menu (X button) |
| `WS_THICKFRAME / WS_SIZEBOX` | `0x00040000` | Resizable frame |
| `WS_GROUP` | `0x00020000` | Start of a control group |
| `WS_TABSTOP` | `0x00010000` | Reachable with Tab |
| `WS_MINIMIZEBOX` | `0x00020000` | Minimize button |
| `WS_MAXIMIZEBOX` | `0x00010000` | Maximize button |
| `WS_OVERLAPPEDWINDOW` | `0x00CF0000` | OVERLAPPED \| CAPTION \| SYSMENU \| THICKFRAME \| MINIMIZEBOX \| MAXIMIZEBOX |
| `WS_POPUPWINDOW` | `0x80880000` | POPUP \| BORDER \| SYSMENU |
| `WS_CHILDWINDOW` | `0x40000000` | Same as WS_CHILD |
| `CW_USEDEFAULT` | `0x80000000` | Let Windows choose the position/size (for x/y/width/height) |

## dwExStyle — all WS_EX_* styles

| Name | Hex | Meaning |
|---|---|---|
| `WS_EX_DLGMODALFRAME` | `0x00000001` | Dialog modal frame |
| `WS_EX_NOPARENTNOTIFY` | `0x00000004` | Do not notify the parent |
| `WS_EX_TOPMOST` | `0x00000008` | Always on top |
| `WS_EX_ACCEPTFILES` | `0x00000010` | Accept file drag-drop |
| `WS_EX_TRANSPARENT` | `0x00000020` | Let the window underneath draw first |
| `WS_EX_MDICHILD` | `0x00000040` | MDI child |
| `WS_EX_TOOLWINDOW` | `0x00000080` | Tool window (not shown on the taskbar) |
| `WS_EX_WINDOWEDGE` | `0x00000100` | Raised window edge |
| `WS_EX_CLIENTEDGE` | `0x00000200` | Sunken client edge |
| `WS_EX_CONTEXTHELP` | `0x00000400` | Help (?) button |
| `WS_EX_RIGHT` | `0x00001000` | Right-aligned |
| `WS_EX_RTLREADING` | `0x00002000` | RTL reading order |
| `WS_EX_LEFTSCROLLBAR` | `0x00004000` | Scrollbar on the left |
| `WS_EX_CONTROLPARENT` | `0x00010000` | Child controls can be tabbed through |
| `WS_EX_STATICEDGE` | `0x00020000` | Static edge |
| `WS_EX_APPWINDOW` | `0x00040000` | Force it onto the taskbar |
| `WS_EX_LAYERED` | `0x00080000` | Layered window (transparency/alpha) |
| `WS_EX_NOINHERITLAYOUT` | `0x00100000` | Do not inherit the layout |
| `WS_EX_NOREDIRECTIONBITMAP` | `0x00200000` | Do not use a redirection bitmap |
| `WS_EX_LAYOUTRTL` | `0x00400000` | RTL layout |
| `WS_EX_COMPOSITED` | `0x02000000` | Draw with double-buffering |
| `WS_EX_NOACTIVATE` | `0x08000000` | Does not take focus when clicked |
