---
title: "RtlImageDirectoryEntryToData တန်ဖိုးများ"
api: "RtlImageDirectoryEntryToData"
slug_ref: "rtlimagedirectoryentrytodata"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## DirectoryEntry — IMAGE_DIRECTORY_ENTRY_*

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `IMAGE_DIRECTORY_ENTRY_EXPORT` | `0` | Export table — ထုတ်ပေးတဲ့ function တွေ |
| `IMAGE_DIRECTORY_ENTRY_IMPORT` | `1` | Import table — သုံးတဲ့ DLL/function တွေ |
| `IMAGE_DIRECTORY_ENTRY_RESOURCE` | `2` | Resource (icon, dialog, string) |
| `IMAGE_DIRECTORY_ENTRY_EXCEPTION` | `3` | Exception table (.pdata, x64) |
| `IMAGE_DIRECTORY_ENTRY_SECURITY` | `4` | Certificate / လက်မှတ် |
| `IMAGE_DIRECTORY_ENTRY_BASERELOC` | `5` | Relocation table |
| `IMAGE_DIRECTORY_ENTRY_DEBUG` | `6` | Debug အချက်အလက် |
| `IMAGE_DIRECTORY_ENTRY_ARCHITECTURE` | `7` | Architecture သီးသန့် |
| `IMAGE_DIRECTORY_ENTRY_GLOBALPTR` | `8` | Global pointer |
| `IMAGE_DIRECTORY_ENTRY_TLS` | `9` | TLS table |
| `IMAGE_DIRECTORY_ENTRY_LOAD_CONFIG` | `10` | Load config |
| `IMAGE_DIRECTORY_ENTRY_BOUND_IMPORT` | `11` | Bound import |
| `IMAGE_DIRECTORY_ENTRY_IAT` | `12` | Import address table |
| `IMAGE_DIRECTORY_ENTRY_DELAY_IMPORT` | `13` | Delay-load import |
| `IMAGE_DIRECTORY_ENTRY_COM_DESCRIPTOR` | `14` | .NET metadata |
