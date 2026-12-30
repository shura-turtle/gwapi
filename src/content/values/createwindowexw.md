---
title: "CreateWindowExW တန်ဖိုးများ"
api: "CreateWindowExW"
slug_ref: "createwindowexw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwStyle — WS_* style အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `WS_OVERLAPPED` | `0x00000000` | ပုံမှန် window |
| `WS_POPUP` | `0x80000000` | Popup window (border မပါ) |
| `WS_CHILD` | `0x40000000` | Child window |
| `WS_MINIMIZE` | `0x20000000` | Minimize လုပ်ထားတယ် |
| `WS_VISIBLE` | `0x10000000` | မြင်ရတယ် |
| `WS_DISABLED` | `0x08000000` | သုံးလို့မရ (gray) |
| `WS_CLIPSIBLINGS` | `0x04000000` | Sibling window တွေ ထပ်တဲ့နေရာ မဆွဲနဲ့ |
| `WS_CLIPCHILDREN` | `0x02000000` | Child window နေရာ မဆွဲနဲ့ |
| `WS_MAXIMIZE` | `0x01000000` | Maximize လုပ်ထားတယ် |
| `WS_CAPTION` | `0x00C00000` | Title bar ပါတယ် (WS_BORDER \| WS_DLGFRAME) |
| `WS_BORDER` | `0x00800000` | Border ပါတယ် |
| `WS_DLGFRAME` | `0x00400000` | Dialog frame |
| `WS_VSCROLL` | `0x00200000` | Vertical scrollbar |
| `WS_HSCROLL` | `0x00100000` | Horizontal scrollbar |
| `WS_SYSMENU` | `0x00080000` | System menu (X ခလုတ်) |
| `WS_THICKFRAME / WS_SIZEBOX` | `0x00040000` | အရွယ် ပြောင်းလို့ရတဲ့ frame |
| `WS_GROUP` | `0x00020000` | Control group အစ |
| `WS_TABSTOP` | `0x00010000` | Tab နဲ့ ရောက်လို့ရတယ် |
| `WS_MINIMIZEBOX` | `0x00020000` | Minimize ခလုတ် |
| `WS_MAXIMIZEBOX` | `0x00010000` | Maximize ခလုတ် |
| `WS_OVERLAPPEDWINDOW` | `0x00CF0000` | OVERLAPPED \| CAPTION \| SYSMENU \| THICKFRAME \| MINIMIZEBOX \| MAXIMIZEBOX |
| `WS_POPUPWINDOW` | `0x80880000` | POPUP \| BORDER \| SYSMENU |
| `WS_CHILDWINDOW` | `0x40000000` | WS_CHILD နဲ့ တူတူပဲ |
| `CW_USEDEFAULT` | `0x80000000` | နေရာ/အရွယ်ကို Windows က ရွေးပေး (x/y/width/height မှာ) |

## dwExStyle — WS_EX_* style အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `WS_EX_DLGMODALFRAME` | `0x00000001` | Dialog modal frame |
| `WS_EX_NOPARENTNOTIFY` | `0x00000004` | Parent ကို အသိမပေးနဲ့ |
| `WS_EX_TOPMOST` | `0x00000008` | အပေါ်ဆုံးမှာ အမြဲနေ |
| `WS_EX_ACCEPTFILES` | `0x00000010` | ဖိုင် drag-drop လက်ခံ |
| `WS_EX_TRANSPARENT` | `0x00000020` | အောက်က window ကို အရင်ဆွဲခိုင်း |
| `WS_EX_MDICHILD` | `0x00000040` | MDI child |
| `WS_EX_TOOLWINDOW` | `0x00000080` | Tool window (taskbar မှာ မပြ) |
| `WS_EX_WINDOWEDGE` | `0x00000100` | Window အနား မြှင့်ထား |
| `WS_EX_CLIENTEDGE` | `0x00000200` | Client အနား နှိမ့်ထား |
| `WS_EX_CONTEXTHELP` | `0x00000400` | Help (?) ခလုတ် |
| `WS_EX_RIGHT` | `0x00001000` | ညာဘက် ကပ် |
| `WS_EX_RTLREADING` | `0x00002000` | RTL ဖတ်ပုံ |
| `WS_EX_LEFTSCROLLBAR` | `0x00004000` | Scrollbar ဘယ်ဘက် |
| `WS_EX_CONTROLPARENT` | `0x00010000` | Child control တွေ Tab သွားလို့ရ |
| `WS_EX_STATICEDGE` | `0x00020000` | Static အနား |
| `WS_EX_APPWINDOW` | `0x00040000` | Taskbar မှာ အတင်းပြ |
| `WS_EX_LAYERED` | `0x00080000` | Layered window (ပွင့်လင်းမှု/alpha) |
| `WS_EX_NOINHERITLAYOUT` | `0x00100000` | Layout မဆက်ခံနဲ့ |
| `WS_EX_NOREDIRECTIONBITMAP` | `0x00200000` | Redirection bitmap မသုံး |
| `WS_EX_LAYOUTRTL` | `0x00400000` | RTL layout |
| `WS_EX_COMPOSITED` | `0x02000000` | Double-buffer နဲ့ ဆွဲ |
| `WS_EX_NOACTIVATE` | `0x08000000` | Click ရင် focus မယူ |
