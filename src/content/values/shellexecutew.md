---
title: "ShellExecuteW တန်ဖိုးများ"
api: "ShellExecuteW"
slug_ref: "shellexecutew"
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
