---
title: "SetUserObjectInformationW တန်ဖိုးများ"
api: "SetUserObjectInformationW"
slug_ref: "setuserobjectinformationw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## nIndex — UOI_* တန်ဖိုးအကုန် (ရေးလို့ရတာ / မရတာ ခွဲပြထားတယ်)

| တန်ဖိုးနာမည် | တန်ဖိုး | ဒီ API နဲ့ ရေးလို့ရလား / မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `UOI_FLAGS` | `1` | **ရတယ်** — `USEROBJECTFLAGS` struct နဲ့ handle flag တွေ သတ်မှတ် |
| `UOI_NAME` | `2` | မရဘူး — နာမည် (Get ဘက်မှာပဲ) |
| `UOI_TYPE` | `3` | မရဘူး — အမျိုးအစား နာမည် (Get ဘက်မှာပဲ) |
| `UOI_USER_SID` | `4` | မရဘူး — ပိုင်ရှင် user SID (Get ဘက်မှာပဲ) |
| `UOI_HEAPSIZE` | `5` | မရဘူး — desktop heap အရွယ် (Get ဘက်မှာပဲ, Vista+) |
| `UOI_IO` | `6` | မရဘူး — input ရနေလား (Get ဘက်မှာပဲ, Vista+) |
| `UOI_TIMERPROC_EXCEPTION_SUPPRESSION` | `7` | **ရတယ်** — TimerProc exception ကို Windows က မျိုချပေးမလား။ hObj = `GetCurrentProcess()`, pvInfo = `BOOL*` (Vista+) |

## USEROBJECTFLAGS.dwFlags

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| (flag မပါ) | `0x0000` | ပုံမှန် |
| `WSF_VISIBLE` | `0x0001` | Window station က မြင်ရတယ် (visible) — window station အတွက်ပဲ အဓိပ္ပာယ် ရှိတယ် |

## USEROBJECTFLAGS field များ

| Field | အဓိပ္ပာယ် |
|---|---|
| fInherit | `TRUE` ဆိုရင် child process က ဒီ လက်မှတ်နံပါတ်ကို ဆက်ခံရမယ် |
| fReserved | သိမ်းထားတာ — `FALSE` (0) ထားပါ |
| dwFlags | `WSF_VISIBLE` (`0x0001`) ဒါမှမဟုတ် `0` |
