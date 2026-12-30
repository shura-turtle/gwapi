---
title: "GetFileAttributesW တန်ဖိုးများ"
api: "GetFileAttributesW"
slug_ref: "getfileattributesw"
---

## FILE_ATTRIBUTE_* — ဖိုင် attribute အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `FILE_ATTRIBUTE_READONLY` | `0x00000001` | ဖတ်ပဲရတယ်၊ ပြင်လို့မရ |
| `FILE_ATTRIBUTE_HIDDEN` | `0x00000002` | ဖျောက်ထားတယ် (Explorer မှာ ပုံမှန် မမြင်ရ) |
| `FILE_ATTRIBUTE_SYSTEM` | `0x00000004` | System ဖိုင် |
| `FILE_ATTRIBUTE_DIRECTORY` | `0x00000010` | Folder ဖြစ်တယ် (သတ်မှတ်လို့မရ၊ အဖြေမှာပဲ ပါတယ်) |
| `FILE_ATTRIBUTE_ARCHIVE` | `0x00000020` | Backup လုပ်ဖို့ မှတ်ထားတယ် |
| `FILE_ATTRIBUTE_DEVICE` | `0x00000040` | Device ဖြစ်တယ် (reserved) |
| `FILE_ATTRIBUTE_NORMAL` | `0x00000080` | ဘာမှ မထူးဘူး။ တခြား attribute နဲ့ တွဲသုံးရင် လျစ်လျူရှုတယ် |
| `FILE_ATTRIBUTE_TEMPORARY` | `0x00000100` | ခဏသုံး ဖိုင် — cache ထဲမှာပဲ ထားတတ်တယ် |
| `FILE_ATTRIBUTE_SPARSE_FILE` | `0x00000200` | Sparse ဖိုင် (အလွတ်နေရာ အများကြီးကို disk မှာ မသိမ်းဘူး) |
| `FILE_ATTRIBUTE_REPARSE_POINT` | `0x00000400` | Link / junction ဖြစ်တယ် |
| `FILE_ATTRIBUTE_COMPRESSED` | `0x00000800` | NTFS compression နဲ့ ချုံ့ထားတယ် |
| `FILE_ATTRIBUTE_OFFLINE` | `0x00001000` | Data က offline storage မှာ (ဖတ်ရင် ကြာမယ်) |
| `FILE_ATTRIBUTE_NOT_CONTENT_INDEXED` | `0x00002000` | Windows Search က index မလုပ်နဲ့ |
| `FILE_ATTRIBUTE_ENCRYPTED` | `0x00004000` | EFS နဲ့ encrypt လုပ်ထားတယ် |
| `FILE_ATTRIBUTE_INTEGRITY_STREAM` | `0x00008000` | ReFS integrity stream ပါတယ် |
| `FILE_ATTRIBUTE_VIRTUAL` | `0x00010000` | Virtual ဖိုင် (system သုံး) |
| `FILE_ATTRIBUTE_NO_SCRUB_DATA` | `0x00020000` | ReFS data scrubbing မလုပ်နဲ့ |
| `FILE_ATTRIBUTE_EA / FILE_ATTRIBUTE_RECALL_ON_OPEN` | `0x00040000` | Extended attribute ပါတယ် / ဖွင့်မှ cloud ကနေ ပြန်ဆွဲမယ် (OneDrive) |
| `FILE_ATTRIBUTE_PINNED` | `0x00080000` | Cloud ဖိုင်ကို စက်ထဲမှာ အမြဲထား (pin) |
| `FILE_ATTRIBUTE_UNPINNED` | `0x00100000` | Cloud ဖိုင်ကို စက်ထဲ မထားနဲ့ |
| `FILE_ATTRIBUTE_RECALL_ON_DATA_ACCESS` | `0x00400000` | Data ဖတ်မှ cloud ကနေ ပြန်ဆွဲမယ် |

Attribute တွေ `|` နဲ့ တွဲပါနိုင်တယ်။ စစ်ချင်ရင် `if (attr & FILE_ATTRIBUTE_DIRECTORY)` လို bit စစ်ရတယ်။ `GetFileAttributesW` ကျရင် `INVALID_FILE_ATTRIBUTES` = `0xFFFFFFFF` ပြန်တယ်။
