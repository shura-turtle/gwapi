---
title: "PostMessageW တန်ဖိုးများ"
api: "PostMessageW"
slug_ref: "postmessagew"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## Msg — WM_* message အဓိကများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `WM_NULL` | `0x0000` | ဘာမှမဟုတ် |
| `WM_CREATE` | `0x0001` | Window ဖန်တီးပြီ |
| `WM_DESTROY` | `0x0002` | Window ပျက်တော့မယ် |
| `WM_MOVE` | `0x0003` | နေရာ ရွှေ့ပြီ |
| `WM_SIZE` | `0x0005` | အရွယ် ပြောင်းပြီ |
| `WM_ACTIVATE` | `0x0006` | Focus ပြောင်းပြီ |
| `WM_SETFOCUS` | `0x0007` | Keyboard focus ရပြီ |
| `WM_KILLFOCUS` | `0x0008` | Keyboard focus ပျောက်ပြီ |
| `WM_ENABLE` | `0x000A` | Enable/disable |
| `WM_SETTEXT` | `0x000C` | စာသား သတ်မှတ် |
| `WM_GETTEXT` | `0x000D` | စာသား ယူ |
| `WM_GETTEXTLENGTH` | `0x000E` | စာသား အရှည် ယူ |
| `WM_PAINT` | `0x000F` | ပြန်ဆွဲရမယ် |
| `WM_CLOSE` | `0x0010` | ပိတ်ခိုင်း |
| `WM_QUERYENDSESSION` | `0x0011` | Session ပိတ်လို့ရလား မေး |
| `WM_QUIT` | `0x0012` | Program ပိတ်ရမယ် |
| `WM_ERASEBKGND` | `0x0014` | နောက်ခံ ဖျက် |
| `WM_SHOWWINDOW` | `0x0018` | Window ပြ/ဖျောက် |
| `WM_ACTIVATEAPP` | `0x001C` | Program focus ပြောင်း |
| `WM_SETCURSOR` | `0x0020` | Cursor သတ်မှတ် |
| `WM_KEYDOWN` | `0x0100` | Key နှိပ် |
| `WM_KEYUP` | `0x0101` | Key လွှတ် |
| `WM_CHAR` | `0x0102` | စာလုံး ရိုက် |
| `WM_SYSKEYDOWN` | `0x0104` | Alt+key နှိပ် |
| `WM_SYSKEYUP` | `0x0105` | Alt key လွှတ် |
| `WM_INITDIALOG` | `0x0110` | Dialog စ |
| `WM_COMMAND` | `0x0111` | Menu/ခလုတ် |
| `WM_SYSCOMMAND` | `0x0112` | System command |
| `WM_TIMER` | `0x0113` | Timer ပြည့်ပြီ |
| `WM_HSCROLL` | `0x0114` | Horizontal scroll |
| `WM_VSCROLL` | `0x0115` | Vertical scroll |
| `WM_MOUSEMOVE` | `0x0200` | Mouse ရွှေ့ |
| `WM_LBUTTONDOWN` | `0x0201` | ဘယ်ခလုတ် နှိပ် |
| `WM_LBUTTONUP` | `0x0202` | ဘယ်ခလုတ် လွှတ် |
| `WM_LBUTTONDBLCLK` | `0x0203` | ဘယ်ခလုတ် နှစ်ခါနှိပ် |
| `WM_RBUTTONDOWN` | `0x0204` | ညာခလုတ် နှိပ် |
| `WM_RBUTTONUP` | `0x0205` | ညာခလုတ် လွှတ် |
| `WM_MBUTTONDOWN` | `0x0207` | အလယ်ခလုတ် နှိပ် |
| `WM_MBUTTONUP` | `0x0208` | အလယ်ခလုတ် လွှတ် |
| `WM_MOUSEWHEEL` | `0x020A` | Mouse wheel |
| `WM_USER` | `0x0400` | ကိုယ်ပိုင် message စ |
| `WM_APP` | `0x8000` | Program ကိုယ်ပိုင် message စ |

SendMessage က တစ်ဖက် window procedure ပြီးမှ ပြန်တယ်။ PostMessage က queue ထဲ ထည့်ပြီး ချက်ချင်း ပြန်တယ်။
