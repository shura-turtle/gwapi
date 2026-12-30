---
title: "ShellExecuteExW တန်ဖိုးများ"
api: "ShellExecuteExW"
slug_ref: "shellexecuteexw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## lpOperation — verb စာသားများ

| တန်ဖိုးနာမည် | စာသား တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `open` | `L"open"` | ဖွင့် (ပုံမှန်) |
| `edit` | `L"edit"` | Editor နဲ့ ဖွင့် |
| `explore` | `L"explore"` | Folder ကို Explorer နဲ့ ဖွင့် |
| `find` | `L"find"` | ရှာ |
| `print` | `L"print"` | Print ထုတ် |
| `runas` | `L"runas"` | Admin အဖြစ် run (UAC မေးတယ်) |
| `NULL` | `NULL` | Default verb သုံး |

## nShowCmd — SW_* တန်ဖိုးများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `SW_HIDE` | `0x0` | ဖျောက် |
| `SW_SHOWNORMAL` | `0x1` | ပုံမှန်ပြ |
| `SW_SHOWMINIMIZED` | `0x2` | Minimize ပြီးပြ |
| `SW_SHOWMAXIMIZED` | `0x3` | Maximize ပြီးပြ |
| `SW_SHOWNOACTIVATE` | `0x4` | ပြ၊ focus မယူ |
| `SW_SHOW` | `0x5` | ပြ |
| `SW_MINIMIZE` | `0x6` | Minimize |
| `SW_SHOWMINNOACTIVE` | `0x7` | Minimize ပြ၊ focus မယူ |
| `SW_SHOWNA` | `0x8` | ပြ၊ focus မယူ |
| `SW_RESTORE` | `0x9` | မူလအတိုင်း ပြန်ထား |
| `SW_SHOWDEFAULT` | `0xA` | Default အတိုင်း ပြ |

## Return value — 32 ထက် ကြီးရင် အောင်မြင်၊ သေးရင် error

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `0` | `0x0` | Memory/resource ကုန်သွားပြီ |
| `SE_ERR_FNF` | `0x2 (2)` | ဖိုင် မတွေ့ဘူး |
| `SE_ERR_PNF` | `0x3 (3)` | လမ်းကြောင်း မတွေ့ဘူး |
| `SE_ERR_ACCESSDENIED` | `0x5 (5)` | ခွင့်မပြုဘူး |
| `SE_ERR_OOM` | `0x8 (8)` | Memory မလုံလောက် |
| `SE_ERR_DLLNOTFOUND` | `0x20 (32)` | DLL မတွေ့ဘူး |
| `SE_ERR_SHARE` | `0x1A (26)` | Sharing violation |
| `SE_ERR_ASSOCINCOMPLETE` | `0x1B (27)` | File association မပြည့်စုံဘူး |
| `SE_ERR_DDETIMEOUT` | `0x1C (28)` | DDE timeout |
| `SE_ERR_DDEFAIL` | `0x1D (29)` | DDE ကျတယ် |
| `SE_ERR_DDEBUSY` | `0x1E (30)` | DDE အလုပ်များနေတယ် |
| `SE_ERR_NOASSOC` | `0x1F (31)` | ဒီ ဖိုင်အမျိုးအစားကို ဖွင့်မယ့် program မရှိ |

## SHELLEXECUTEINFOW.fMask — SEE_MASK_* flag အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `SEE_MASK_DEFAULT` | `0x00000000` | Default |
| `SEE_MASK_CLASSNAME` | `0x00000001` | Class နာမည် သုံး |
| `SEE_MASK_CLASSKEY` | `0x00000003` | Class key သုံး |
| `SEE_MASK_IDLIST` | `0x00000004` | ID list သုံး |
| `SEE_MASK_INVOKEIDLIST` | `0x0000000C` | Context menu verb ခေါ် |
| `SEE_MASK_ICON` | `0x00000010` | Icon သုံး (ခေတ်ဟောင်း) |
| `SEE_MASK_HOTKEY` | `0x00000020` | Hotkey သုံး |
| `SEE_MASK_NOCLOSEPROCESS` | `0x00000040` | Process handle ပြန်ပေး (မပိတ်နဲ့) |
| `SEE_MASK_CONNECTNETDRV` | `0x00000080` | Network drive ဆက် |
| `SEE_MASK_NOASYNC` | `0x00000100` | Async မလုပ်နဲ့ |
| `SEE_MASK_FLAG_DDEWAIT` | `0x00000100` | DDE စောင့် |
| `SEE_MASK_DOENVSUBST` | `0x00000200` | Environment variable ဖြန့်ပေး |
| `SEE_MASK_FLAG_NO_UI` | `0x00000400` | Error dialog မပြနဲ့ |
| `SEE_MASK_UNICODE` | `0x00004000` | Unicode |
| `SEE_MASK_NO_CONSOLE` | `0x00008000` | Console မဖန်တီးနဲ့ |
| `SEE_MASK_ASYNCOK` | `0x00100000` | Async ရတယ် |
| `SEE_MASK_HMONITOR` | `0x00200000` | Monitor handle သုံး |
| `SEE_MASK_NOZONECHECKS` | `0x00800000` | Zone စစ်တာ ကျော် |
| `SEE_MASK_NOQUERYCLASSSTORE` | `0x01000000` | Class store မမေးနဲ့ |
| `SEE_MASK_WAITFORINPUTIDLE` | `0x02000000` | Input idle စောင့် |
| `SEE_MASK_FLAG_LOG_USAGE` | `0x04000000` | Usage မှတ်တမ်းတင် |
