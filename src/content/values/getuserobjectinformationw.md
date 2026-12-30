---
title: "GetUserObjectInformationW တန်ဖိုးများ"
api: "GetUserObjectInformationW"
slug_ref: "getuserobjectinformationw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## nIndex — UOI_* တန်ဖိုးအကုန်

| တန်ဖိုးနာမည် | တန်ဖိုး | pvInfo ထဲ ဘာရလဲ / မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `UOI_FLAGS` | `1` | `USEROBJECTFLAGS` struct — inherit ဖြစ်မလား, visible ဖြစ်လား |
| `UOI_NAME` | `2` | Object နာမည် စာသား (ဥပမာ `L"Default"`, `L"WinSta0"`) |
| `UOI_TYPE` | `3` | အမျိုးအစား နာမည် စာသား (`L"Desktop"` ဒါမှမဟုတ် `L"WindowStation"`) |
| `UOI_USER_SID` | `4` | ချိတ်ထားတဲ့ user ရဲ့ `SID` struct။ User မရှိရင် လိုတဲ့ အရွယ်က 0 |
| `UOI_HEAPSIZE` | `5` | Desktop heap အရွယ် (KB) `ULONG` အဖြစ်။ Desktop ပဲ ရတယ်, Vista နောက်ပိုင်းမှ |
| `UOI_IO` | `6` | `BOOL` — ဒီ desktop က user input ရနေလား (`TRUE`/`FALSE`)။ Desktop ပဲ, Vista နောက်ပိုင်းမှ |

## USEROBJECTFLAGS.dwFlags

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| (flag မပါ) | `0x0000` | ပုံမှန် |
| `WSF_VISIBLE` | `0x0001` | Window station က မြင်ရတယ် (visible) — interactive window station မှာ ပါတယ် |
