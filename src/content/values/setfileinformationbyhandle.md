---
title: "SetFileInformationByHandle တန်ဖိုးများ"
api: "SetFileInformationByHandle"
slug_ref: "setfileinformationbyhandle"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## FILE_INFO_BY_HANDLE_CLASS တန်ဖိုးများ

ဒါက `GetFileInformationByHandleEx` / `SetFileInformationByHandle` မှာ သုံးတဲ့ enum။ NT native ရဲ့ `FILE_INFORMATION_CLASS` (NtQueryInformationFile မှာ သုံး၊ FileBasicInformation=4 စသဖြင့်) နဲ့ မတူဘူး — နံပါတ်တွေ မရောနဲ့။

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | struct / အဓိပ္ပာယ် |
|---|---|---|
| `FileBasicInfo` | `0x00 (0)` | FILE_BASIC_INFO — အချိန် 4 ခု + attribute (get/set) |
| `FileStandardInfo` | `0x01 (1)` | FILE_STANDARD_INFO — အရွယ်အစား၊ link အရေအတွက် (get ပဲ) |
| `FileNameInfo` | `0x02 (2)` | FILE_NAME_INFO — ဖိုင်နာမည် (get ပဲ) |
| `FileRenameInfo` | `0x03 (3)` | FILE_RENAME_INFO — နာမည်ပြောင်း (set ပဲ) |
| `FileDispositionInfo` | `0x04 (4)` | FILE_DISPOSITION_INFO — ပိတ်ရင် ဖျက် (set ပဲ) |
| `FileAllocationInfo` | `0x05 (5)` | FILE_ALLOCATION_INFO — disk နေရာ ကြိုယူ (set ပဲ) |
| `FileEndOfFileInfo` | `0x06 (6)` | FILE_END_OF_FILE_INFO — ဖိုင်အဆုံး သတ်မှတ် (set ပဲ) |
| `FileStreamInfo` | `0x07 (7)` | FILE_STREAM_INFO — alternate data stream စာရင်း (get ပဲ) |
| `FileCompressionInfo` | `0x08 (8)` | FILE_COMPRESSION_INFO (get ပဲ) |
| `FileAttributeTagInfo` | `0x09 (9)` | FILE_ATTRIBUTE_TAG_INFO (get ပဲ) |
| `FileIdBothDirectoryInfo` | `0x0A (10)` | Folder ထဲက ဖိုင်စာရင်း + ID (get ပဲ) |
| `FileIdBothDirectoryRestartInfo` | `0x0B (11)` | အပေါ်ကဟာ အစက ပြန်စ (get ပဲ) |
| `FileIoPriorityHintInfo` | `0x0C (12)` | FILE_IO_PRIORITY_HINT_INFO — I/O ဦးစားပေး (set ပဲ) |
| `FileRemoteProtocolInfo` | `0x0D (13)` | Remote protocol အချက်အလက် (get ပဲ) |
| `FileFullDirectoryInfo` | `0x0E (14)` | Folder စာရင်း အပြည့် (get ပဲ) |
| `FileFullDirectoryRestartInfo` | `0x0F (15)` | အပေါ်ကဟာ အစက ပြန်စ (get ပဲ) |
| `FileStorageInfo` | `0x10 (16)` | FILE_STORAGE_INFO (get ပဲ) |
| `FileAlignmentInfo` | `0x11 (17)` | FILE_ALIGNMENT_INFO (get ပဲ) |
| `FileIdInfo` | `0x12 (18)` | FILE_ID_INFO — volume serial + file ID (get ပဲ) |
| `FileIdExtdDirectoryInfo` | `0x13 (19)` | Folder စာရင်း + ID အရှည် (get ပဲ) |
| `FileIdExtdDirectoryRestartInfo` | `0x14 (20)` | အပေါ်ကဟာ အစက ပြန်စ (get ပဲ) |
| `FileDispositionInfoEx` | `0x15 (21)` | FILE_DISPOSITION_INFO_EX (set ပဲ) |
| `FileRenameInfoEx` | `0x16 (22)` | FILE_RENAME_INFO_EX (set ပဲ) |
| `FileCaseSensitiveInfo` | `0x17 (23)` | FILE_CASE_SENSITIVE_INFO (get/set) |
| `FileNormalizedNameInfo` | `0x18 (24)` | FILE_NAME_INFO ပုံမှန်နာမည် (get ပဲ) |
| `MaximumFileInfoByHandleClass` | `0x19 (25)` | အပေါ်ကန့်သတ်ချက် — တန်ဖိုးအဖြစ် မသုံးရ |

## လိုတဲ့ access

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | ဘယ်အတွက်လဲ |
|---|---|---|
| `DELETE` | `0x00010000` | ဖျက် / နာမည်ပြောင်း |
| `FILE_WRITE_ATTRIBUTES` | `0x00000100` | အချိန် / attribute ပြင် |
| `GENERIC_WRITE` | `0x40000000` | အရွယ်အစား / allocation ပြင် |
| `ERROR_ACCESS_DENIED` | `0x5 (5)` | Access မလုံလောက်ဘူး |
