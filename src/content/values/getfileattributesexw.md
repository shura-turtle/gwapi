---
title: "GetFileAttributesExW တန်ဖိုးများ"
api: "GetFileAttributesExW"
slug_ref: "getfileattributesexw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## fInfoLevelId — တောင်းတဲ့ အချက်အလက် အမျိုးအစား

| Name | Hex | Meaning |
|---|---|---|
| `GetFileExInfoStandard` | `0x0` | Attribute, အချိန် ၃ ခု၊ အရွယ်အစား အကုန်ရတယ် |
| `GetFileExMaxInfoLevel` | `0x1` | အကန့်အသတ် ပြတဲ့ တန်ဖိုး — တကယ်မသုံးရဘူး |

## dwFileAttributes — အဓိက FILE_ATTRIBUTE_*

| Name | Hex | Meaning |
|---|---|---|
| `FILE_ATTRIBUTE_READONLY` | `0x00000001` | Read-only |
| `FILE_ATTRIBUTE_HIDDEN` | `0x00000002` | Hidden |
| `FILE_ATTRIBUTE_SYSTEM` | `0x00000004` | System ဖိုင် |
| `FILE_ATTRIBUTE_DIRECTORY` | `0x00000010` | Folder ဖြစ်တယ် |
| `FILE_ATTRIBUTE_ARCHIVE` | `0x00000020` | Archive bit |
| `FILE_ATTRIBUTE_REPARSE_POINT` | `0x00000400` | Symlink/junction လို reparse point |
