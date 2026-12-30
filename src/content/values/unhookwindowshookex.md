---
title: "UnhookWindowsHookEx တန်ဖိုးများ"
api: "UnhookWindowsHookEx"
slug_ref: "unhookwindowshookex"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## idHook — WH_* hook အမျိုးအစား အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `WH_MSGFILTER` | `0xFFFFFFFF (-1)` | Dialog/menu/scrollbar message တွေ ကြားဝင် |
| `WH_JOURNALRECORD` | `0x0 (0)` | Keyboard/mouse input အကုန် မှတ်တမ်းတင် |
| `WH_JOURNALPLAYBACK` | `0x1 (1)` | မှတ်ထားတဲ့ input ပြန်ဖွင့် |
| `WH_KEYBOARD` | `0x2 (2)` | Keyboard message တွေ (thread တစ်ခုချင်း) |
| `WH_GETMESSAGE` | `0x3 (3)` | GetMessage/PeekMessage က ရတဲ့ message တွေ |
| `WH_CALLWNDPROC` | `0x4 (4)` | Window procedure ဆီ ပို့မယ့် message တွေ (မရောက်ခင်) |
| `WH_CBT` | `0x5 (5)` | Window ဖန်တီး/ဖျက်/ရွှေ့ စတဲ့ CBT အဖြစ်အပျက်တွေ |
| `WH_SYSMSGFILTER` | `0x6 (6)` | System တစ်ခုလုံး dialog/menu message တွေ |
| `WH_MOUSE` | `0x7 (7)` | Mouse message တွေ (thread တစ်ခုချင်း) |
| `WH_HARDWARE` | `0x8 (8)` | Hardware message (ခေတ်ဟောင်း) |
| `WH_DEBUG` | `0x9 (9)` | တခြား hook တွေကို debug လုပ်ဖို့ |
| `WH_SHELL` | `0xA (10)` | Shell အဖြစ်အပျက်တွေ (window ပေါ်/ပျောက် စသည်) |
| `WH_FOREGROUNDIDLE` | `0xB (11)` | Foreground thread အားနေတဲ့အချိန် |
| `WH_CALLWNDPROCRET` | `0xC (12)` | Window procedure က ပြန်လာပြီးနောက် |
| `WH_KEYBOARD_LL` | `0xD (13)` | Keyboard input အကုန် (low-level, global) — keylogger တွေ သုံးတယ် |
| `WH_MOUSE_LL` | `0xE (14)` | Mouse input အကုန် (low-level, global) |

Global hook (dwThreadId = 0) ဆိုရင် callback က DLL ထဲမှာ ရှိရမယ် — low-level (LL) hook နှစ်ခုကတော့ ကိုယ့် exe ထဲက callback နဲ့ ရတယ်။

## Callback ရဲ့ nCode — HC_* တန်ဖိုးများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `HC_ACTION` | `0x0 (0)` | ပုံမှန် — wParam/lParam မှာ အချက်အလက် ပါတယ် |
| `HC_GETNEXT` | `0x1 (1)` | နောက် message ယူပါ (journal playback) |
| `HC_SKIP` | `0x2 (2)` | ဒီ message ကို ကျော်ပါ (journal playback) |
| `HC_NOREMOVE / HC_NOREM` | `0x3 (3)` | Message ကို queue ကနေ မဖြုတ်ဘဲ ကြည့်တာ |
| `HC_SYSMODALON` | `0x4 (4)` | System modal dialog ပေါ်လာတယ် |
| `HC_SYSMODALOFF` | `0x5 (5)` | System modal dialog ပျောက်သွားတယ် |

nCode က 0 ထက် ငယ်ရင် ကိုယ့်ဘာသာ မကိုင်ဘဲ CallNextHookEx ကို တန်းလွှဲပေးရတယ်။
