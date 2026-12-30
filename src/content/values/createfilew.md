---
title: "CreateFileW တန်ဖိုးများ"
api: "CreateFileW"
slug_ref: "createfilew"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwDesiredAccess — ဘာလုပ်ခွင့်တောင်းလဲ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `0` | `0x00000000` | ဘာလုပ်ခွင့်မှ မတောင်းဘူး — ဖိုင်ရှိလား စစ်ဖို့၊ attribute မေးဖို့ပဲ ဖွင့်တာ |
| `GENERIC_READ` | `0x80000000` | ဖတ်ခွင့် (အသုံးအများဆုံး) |
| `GENERIC_WRITE` | `0x40000000` | ရေးခွင့် |
| `GENERIC_EXECUTE` | `0x20000000` | Run/execute ခွင့် |
| `GENERIC_ALL` | `0x10000000` | လုပ်ခွင့် အကုန် |
| `DELETE` | `0x00010000` | ဖျက်ခွင့် (FILE_FLAG_DELETE_ON_CLOSE နဲ့ တွဲသုံးတတ်တယ်) |
| `READ_CONTROL` | `0x00020000` | Security descriptor ဖတ်ခွင့် |
| `WRITE_DAC` | `0x00040000` | ခွင့်ပြုစာရင်း (DACL) ပြင်ခွင့် |
| `WRITE_OWNER` | `0x00080000` | ပိုင်ရှင် ပြောင်းခွင့် |
| `SYNCHRONIZE` | `0x00100000` | I/O ပြီးတဲ့အထိ စောင့်ခွင့် |
| `FILE_READ_DATA / FILE_LIST_DIRECTORY` | `0x0001` | ဖိုင် data ဖတ်ခွင့် / folder ဆိုရင် အထဲက စာရင်း ကြည့်ခွင့် |
| `FILE_WRITE_DATA / FILE_ADD_FILE` | `0x0002` | ဖိုင် data ရေးခွင့် / folder ထဲ ဖိုင်ထည့်ခွင့် |
| `FILE_APPEND_DATA / FILE_ADD_SUBDIRECTORY` | `0x0004` | ဖိုင်အဆုံးမှာ ထပ်ရေးခွင့် / folder ထဲ subfolder လုပ်ခွင့် |
| `FILE_READ_EA` | `0x0008` | Extended attribute ဖတ်ခွင့် |
| `FILE_WRITE_EA` | `0x0010` | Extended attribute ရေးခွင့် |
| `FILE_EXECUTE / FILE_TRAVERSE` | `0x0020` | Run ခွင့် / folder ကို ဖြတ်သွားခွင့် |
| `FILE_DELETE_CHILD` | `0x0040` | Folder ထဲက ဖိုင်/ subfolder ဖျက်ခွင့် |
| `FILE_READ_ATTRIBUTES` | `0x0080` | Attribute (အရွယ်၊ ရက်စွဲ စသည်) ဖတ်ခွင့် |
| `FILE_WRITE_ATTRIBUTES` | `0x0100` | Attribute ရေးခွင့် |
| `FILE_ALL_ACCESS` | `0x001F01FF` | ဖိုင်လုပ်ခွင့် အကုန် |
| `FILE_GENERIC_READ` | `0x00120089` | GENERIC_READ ကို ဖိုင်အတွက် ပြောင်းထားတာ |
| `FILE_GENERIC_WRITE` | `0x00120116` | GENERIC_WRITE ကို ဖိုင်အတွက် ပြောင်းထားတာ |
| `FILE_GENERIC_EXECUTE` | `0x001200A0` | GENERIC_EXECUTE ကို ဖိုင်အတွက် ပြောင်းထားတာ |

ဥပမာ ဖတ်+ရေးဆို `GENERIC_READ | GENERIC_WRITE` = `0xC0000000`။

## dwShareMode — ကိုယ်ဖွင့်ထားတုန်း တခြားသူကို ဘာခွင့်ပေးမလဲ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `0` | `0x00000000` | တခြားသူ ဘာမှ ဖွင့်ခွင့်မရ (ကိုယ်တစ်ယောက်တည်း) |
| `FILE_SHARE_READ` | `0x00000001` | တခြားသူ ဖတ်ဖို့ ဖွင့်ခွင့်ပေး |
| `FILE_SHARE_WRITE` | `0x00000002` | တခြားသူ ရေးဖို့ ဖွင့်ခွင့်ပေး |
| `FILE_SHARE_DELETE` | `0x00000004` | တခြားသူ ဖျက်ဖို့ / နာမည်ပြောင်းဖို့ ဖွင့်ခွင့်ပေး |

ပုံမှန် `FILE_SHARE_READ | FILE_SHARE_WRITE` = `0x3` ပေးတတ်တယ်။ Share မပေးရင် တခြား program ဖွင့်တဲ့အခါ `ERROR_SHARING_VIOLATION` (32) ကျတယ်။

## dwCreationDisposition — ဖိုင်ရှိပြီးသား/မရှိရင် ဘာလုပ်မလဲ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `CREATE_NEW` | `0x00000001` | အသစ်ပဲ လုပ်မယ်။ ရှိပြီးသားဆို ကျတယ် (`ERROR_FILE_EXISTS` 80) |
| `CREATE_ALWAYS` | `0x00000002` | အမြဲ အသစ်လုပ်။ ရှိပြီးသားဆို အဟောင်းကို ဖျက်ပြီး အသစ်စ (overwrite) |
| `OPEN_EXISTING` | `0x00000003` | ရှိမှဖွင့်။ မရှိရင် ကျတယ် (`ERROR_FILE_NOT_FOUND` 2)။ Device ဖွင့်ရင် ဒါပဲသုံးရတယ် |
| `OPEN_ALWAYS` | `0x00000004` | ရှိရင် ဖွင့်၊ မရှိရင် အသစ်လုပ် |
| `TRUNCATE_EXISTING` | `0x00000005` | ရှိပြီးသား ဖိုင်ကို အရွယ်အစား 0 ဖြစ်အောင် ဖြတ်ပစ်ပြီး ဖွင့်။ GENERIC_WRITE လိုတယ် |

## dwFlagsAndAttributes (အပိုင်း ၁) — FILE_ATTRIBUTE_*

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

## dwFlagsAndAttributes (အပိုင်း ၂) — FILE_FLAG_*

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `FILE_FLAG_WRITE_THROUGH` | `0x80000000` | ရေးတိုင်း disk အထိ တန်းရောက်အောင် ရေး (cache မှာ မစောင့်နဲ့) |
| `FILE_FLAG_OVERLAPPED` | `0x40000000` | Async I/O — ဖတ်/ရေးရင်း မစောင့်ဘဲ ဆက်လုပ်လို့ရတယ် |
| `FILE_FLAG_NO_BUFFERING` | `0x20000000` | Cache မသုံးဘဲ disk ကို တိုက်ရိုက်။ Buffer က sector အရွယ်နဲ့ align ဖြစ်ရမယ် |
| `FILE_FLAG_RANDOM_ACCESS` | `0x10000000` | ကျပန်း နေရာတွေ ဖတ်မယ် (cache ကို အဲဒီလို ပြင်ထား) |
| `FILE_FLAG_SEQUENTIAL_SCAN` | `0x08000000` | အစဉ်လိုက် ဖတ်မယ် (cache က ကြိုဖတ်ပေးတယ်) |
| `FILE_FLAG_DELETE_ON_CLOSE` | `0x04000000` | Handle ပိတ်တာနဲ့ ဖိုင်ကို ဖျက်ပစ်။ DELETE access လိုတယ် |
| `FILE_FLAG_BACKUP_SEMANTICS` | `0x02000000` | Folder ကို ဖွင့်ဖို့ / backup အတွက် လိုတယ် |
| `FILE_FLAG_POSIX_SEMANTICS` | `0x01000000` | နာမည်မှာ အကြီး/အသေး စာလုံး ခွဲခြား (POSIX ပုံစံ) |
| `FILE_FLAG_SESSION_AWARE` | `0x00800000` | Session အလိုက် device (ဥပမာ \\.\GLOBALROOT) |
| `FILE_FLAG_OPEN_REPARSE_POINT` | `0x00200000` | Link ဆိုရင် link ကိုယ်တိုင်ကို ဖွင့် (ညွှန်တဲ့နေရာ မဟုတ်) |
| `FILE_FLAG_OPEN_NO_RECALL` | `0x00100000` | Cloud ဖိုင်ကို ပြန်မဆွဲဘဲ ဖွင့် |
| `FILE_FLAG_FIRST_PIPE_INSTANCE` | `0x00080000` | Named pipe ရဲ့ ပထမဆုံး instance ဖြစ်ရမယ် |
| `SECURITY_SQOS_PRESENT` | `0x00100000` | Impersonation အဆင့် သတ်မှတ်ထားတယ် (အောက်က ၄ ခုထဲက တစ်ခုနဲ့ တွဲ) |
| `SECURITY_ANONYMOUS` | `0x00000000` | Server က ကိုယ့်ကို ဘယ်သူမှန်း မသိရ |
| `SECURITY_IDENTIFICATION` | `0x00010000` | Server က ကိုယ့်ကို သိရုံပဲ၊ ကိုယ့်အဖြစ် လုပ်ခွင့်မရ |
| `SECURITY_IMPERSONATION` | `0x00020000` | Server က ကိုယ့်အဖြစ် ဟန်ဆောင်ပြီး လုပ်ခွင့်ရ (ပုံမှန်) |
| `SECURITY_DELEGATION` | `0x00030000` | Server က ကိုယ့်အဖြစ် တခြားစက်အထိ ဆက်လုပ်ခွင့်ရ |
| `SECURITY_EFFECTIVE_ONLY` | `0x00080000` | ဖွင့်ထားတဲ့ privilege တွေပဲ server ကို ပေး |

ကျရင် return က `INVALID_HANDLE_VALUE` = `(HANDLE)-1` = `0xFFFFFFFFFFFFFFFF` (64-bit) ဖြစ်တယ် — `NULL` မဟုတ်ဘူး၊ သတိထား။
