---
title: "MessageBoxW တန်ဖိုးများ"
api: "MessageBoxW"
slug_ref: "messageboxw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## uType (အပိုင်း ၁) — ခလုတ် အမျိုးအစား (တစ်ခုပဲ ရွေး)

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `MB_OK` | `0x00000000` | OK ခလုတ် တစ်ခု |
| `MB_OKCANCEL` | `0x00000001` | OK + Cancel |
| `MB_ABORTRETRYIGNORE` | `0x00000002` | Abort + Retry + Ignore |
| `MB_YESNOCANCEL` | `0x00000003` | Yes + No + Cancel |
| `MB_YESNO` | `0x00000004` | Yes + No |
| `MB_RETRYCANCEL` | `0x00000005` | Retry + Cancel |
| `MB_CANCELTRYCONTINUE` | `0x00000006` | Cancel + Try Again + Continue |

## uType (အပိုင်း ၂) — Icon (တစ်ခုပဲ ရွေး)

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `MB_ICONHAND / MB_ICONERROR / MB_ICONSTOP` | `0x00000010` | အနီရောင် ရပ်/အမှား icon |
| `MB_ICONQUESTION` | `0x00000020` | မေးခွန်းအမှတ် icon |
| `MB_ICONEXCLAMATION / MB_ICONWARNING` | `0x00000030` | အဝါရောင် သတိပေး icon |
| `MB_ICONASTERISK / MB_ICONINFORMATION` | `0x00000040` | အပြာရောင် အချက်အလက် icon |
| `MB_USERICON` | `0x00000080` | ကိုယ့် icon ကိုယ်သုံး |

## uType (အပိုင်း ၃) — ပုံမှန် ရွေးထားတဲ့ ခလုတ်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `MB_DEFBUTTON1` | `0x00000000` | ပထမ ခလုတ် (ပုံမှန်) |
| `MB_DEFBUTTON2` | `0x00000100` | ဒုတိယ ခလုတ် |
| `MB_DEFBUTTON3` | `0x00000200` | တတိယ ခလုတ် |
| `MB_DEFBUTTON4` | `0x00000300` | စတုတ္ထ ခလုတ် |

## uType (အပိုင်း ၄) — Modality နဲ့ တခြား flag များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `MB_APPLMODAL` | `0x00000000` | ဒီ program ရဲ့ window တွေပဲ ပိတ်ထား (ပုံမှန်) |
| `MB_SYSTEMMODAL` | `0x00001000` | Window အကုန် အပေါ်မှာ နေတယ် |
| `MB_TASKMODAL` | `0x00002000` | ဒီ thread ရဲ့ window အကုန် ပိတ်ထား |
| `MB_HELP` | `0x00004000` | Help ခလုတ် ထည့်ပြ |
| `MB_NOFOCUS` | `0x00008000` | Focus မယူနဲ့ |
| `MB_SETFOREGROUND` | `0x00010000` | ရှေ့ဆုံးကို ခေါ်လာပေး |
| `MB_DEFAULT_DESKTOP_ONLY` | `0x00020000` | Default desktop မှာပဲ ပြ |
| `MB_TOPMOST` | `0x00040000` | အပေါ်ဆုံးမှာ အမြဲနေ (WS_EX_TOPMOST) |
| `MB_RIGHT` | `0x00080000` | စာကို ညာဘက် ကပ်ချ |
| `MB_RTLREADING` | `0x00100000` | ညာကနေ ဘယ်ကို ဖတ်တဲ့ ဘာသာအတွက် |
| `MB_SERVICE_NOTIFICATION` | `0x00200000` | Service ကနေ desktop မှာ ပြဖို့ (session 0 ကနေ) |
| `MB_SERVICE_NOTIFICATION_NT3X` | `0x00040000` | MB_TOPMOST နဲ့ တန်ဖိုးတူ (ခေတ်ဟောင်း နာမည်) |

ဥပမာ `MB_YESNO | MB_ICONQUESTION | MB_DEFBUTTON2` = `0x00000124`။

## Return value — နှိပ်လိုက်တဲ့ ခလုတ် ID_*

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `IDOK` | `0x1 (1)` | OK နှိပ်တယ် |
| `IDCANCEL` | `0x2 (2)` | Cancel နှိပ်တယ် / Esc / X ပိတ်တယ် |
| `IDABORT` | `0x3 (3)` | Abort |
| `IDRETRY` | `0x4 (4)` | Retry |
| `IDIGNORE` | `0x5 (5)` | Ignore |
| `IDYES` | `0x6 (6)` | Yes |
| `IDNO` | `0x7 (7)` | No |
| `IDCLOSE` | `0x8 (8)` | Close |
| `IDHELP` | `0x9 (9)` | Help |
| `IDTRYAGAIN` | `0xA (10)` | Try Again |
| `IDCONTINUE` | `0xB (11)` | Continue |
| `IDTIMEOUT` | `0x7D00 (32000)` | MessageBoxTimeout မှာ အချိန်ကုန်သွားတယ် |

ကျရင် 0 ပြန်တယ်။
