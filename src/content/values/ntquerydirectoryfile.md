---
title: "NtQueryDirectoryFile တန်ဖိုးများ"
api: "NtQueryDirectoryFile"
slug_ref: "ntquerydirectoryfile"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## FileInformationClass — directory အတွက် သုံးလို့ရတာများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `FileDirectoryInformation` | `1` | အခြေခံ — နာမည်၊ အရွယ်၊ အချိန်၊ attribute |
| `FileFullDirectoryInformation` | `2` | အခြေခံ + EA အရွယ် |
| `FileBothDirectoryInformation` | `3` | အခြေခံ + နာမည်အတို (8.3) — အသုံးအများဆုံး |
| `FileNamesInformation` | `12` | နာမည်တွေချည်းပဲ — အပေါ့ဆုံး၊ မြန်တယ် |
| `FileIdBothDirectoryInformation` | `37` | Both + file ID |
| `FileIdFullDirectoryInformation` | `38` | Full + file ID |
| `FileIdExtdDirectoryInformation` | `60` | ID အပြည့် (128-bit) နဲ့ |
| `FileIdExtdBothDirectoryInformation` | `63` | ID အပြည့် + နာမည်အတို |

## Entry struct အထဲက field အရေးကြီးတာများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `NextEntryOffset` | `ULONG (struct အစ)` | နောက် entry အထိ byte အကွာအဝေး၊ 0 ဆို နောက်ဆုံး |
| `FileNameLength` | `ULONG` | နာမည် byte အရှည် (null မပါ) |
| `EndOfFile / AllocationSize` | `LARGE_INTEGER` | ဖိုင်အရွယ် / disk ခွဲထားတာ |
| `FileAttributes` | `ULONG` | FILE_ATTRIBUTE_* flag တွေ |
| `FileName[1]` | `WCHAR[]` | နာမည် (null နဲ့ မဆုံးဘူး — FileNameLength နဲ့ ဖတ်) |
