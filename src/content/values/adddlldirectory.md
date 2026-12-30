---
title: "AddDllDirectory တန်ဖိုးများ"
api: "AddDllDirectory"
slug_ref: "adddlldirectory"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## DLL ရှာတဲ့နေရာ flag များ (LoadLibraryExW / SetDefaultDllDirectories မှာ သုံး)

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `LOAD_LIBRARY_SEARCH_DLL_LOAD_DIR` | `0x00000100` | DLL ရှိတဲ့ folder ထဲမှာ ရှာ (full path ပေးမှ) |
| `LOAD_LIBRARY_SEARCH_APPLICATION_DIR` | `0x00000200` | Program (.exe) ရှိတဲ့ folder |
| `LOAD_LIBRARY_SEARCH_USER_DIRS` | `0x00000400` | AddDllDirectory နဲ့ ထပ်ထည့်ထားတဲ့ folder တွေ |
| `LOAD_LIBRARY_SEARCH_SYSTEM32` | `0x00000800` | System32 folder ပဲ |
| `LOAD_LIBRARY_SEARCH_DEFAULT_DIRS` | `0x00001000` | ပုံမှန် အစုံ = Application + System32 + User dirs |
| `ERROR_INVALID_PARAMETER` | `0x57 (87)` | Parameter မှားနေတယ် |
| `ERROR_MOD_NOT_FOUND` | `0x7E (126)` | DLL မတွေ့ဘူး |

## ဆက်စပ် function များ

| Function | လုပ်တာ |
|---|---|
| `RemoveDllDirectory(cookie)` | ထည့်ထားတဲ့ folder ကို ပြန်ဖယ် |
| `SetDefaultDllDirectories(flags)` | Process တစ်ခုလုံးရဲ့ ပုံမှန် ရှာနေရာတွေ သတ်မှတ် |
