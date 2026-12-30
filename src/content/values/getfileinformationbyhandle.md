---
title: "GetFileInformationByHandle တန်ဖိုးများ"
api: "GetFileInformationByHandle"
slug_ref: "getfileinformationbyhandle"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## BY_HANDLE_FILE_INFORMATION field များ

| Field | အဓိပ္ပာယ် |
|---|---|
| `dwFileAttributes` | FILE_ATTRIBUTE_* flag တွေ |
| `ftCreationTime` | ဆောက်တဲ့အချိန် (UTC FILETIME) |
| `ftLastAccessTime` | နောက်ဆုံး ဖတ်/ရေးချိန် |
| `ftLastWriteTime` | နောက်ဆုံး ပြင်ချိန် |
| `dwVolumeSerialNumber` | Disk volume နံပါတ် |
| `nFileSizeHigh / nFileSizeLow` | ဖိုင်အရွယ်အစား 64-bit နှစ်ပိုင်း |
| `nNumberOfLinks` | Hard link အရေအတွက် |
| `nFileIndexHigh / nFileIndexLow` | File ID 64-bit နှစ်ပိုင်း |

## FILE_ATTRIBUTE_* အသုံးများတာများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | အဓိပ္ပာယ် |
|---|---|---|
| `FILE_ATTRIBUTE_READONLY` | `0x00000001` | ဖတ်ပဲရတယ် |
| `FILE_ATTRIBUTE_HIDDEN` | `0x00000002` | ဝှက်ထားတယ် |
| `FILE_ATTRIBUTE_SYSTEM` | `0x00000004` | System ဖိုင် |
| `FILE_ATTRIBUTE_DIRECTORY` | `0x00000010` | Folder |
| `FILE_ATTRIBUTE_ARCHIVE` | `0x00000020` | Archive bit |
| `FILE_ATTRIBUTE_NORMAL` | `0x00000080` | ပုံမှန် ဖိုင် |
| `FILE_ATTRIBUTE_TEMPORARY` | `0x00000100` | ခဏသုံး ဖိုင် |
| `FILE_ATTRIBUTE_REPARSE_POINT` | `0x00000400` | Symlink / junction |
