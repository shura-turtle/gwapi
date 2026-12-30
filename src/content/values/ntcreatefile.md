---
title: "NtCreateFile တန်ဖိုးများ"
api: "NtCreateFile"
slug_ref: "ntcreatefile"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## DesiredAccess — FILE_* access rights

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `FILE_READ_DATA` | `0x0001` | Data ဖတ်ခွင့် |
| `FILE_WRITE_DATA` | `0x0002` | Data ရေးခွင့် |
| `FILE_APPEND_DATA` | `0x0004` | အဆုံးမှာ ထပ်ရေးခွင့် |
| `FILE_READ_EA` | `0x0008` | EA ဖတ်ခွင့် |
| `FILE_WRITE_EA` | `0x0010` | EA ရေးခွင့် |
| `FILE_EXECUTE` | `0x0020` | Execute ခွင့် |
| `FILE_DELETE_CHILD` | `0x0040` | အထဲက ဖျက်ခွင့် |
| `FILE_READ_ATTRIBUTES` | `0x0080` | Attribute ဖတ်ခွင့် |
| `FILE_WRITE_ATTRIBUTES` | `0x0100` | Attribute ရေးခွင့် |
| `DELETE` | `0x00010000` | ဖျက်ခွင့် |
| `READ_CONTROL` | `0x00020000` | Security descriptor ဖတ်ခွင့် |
| `WRITE_DAC` | `0x00040000` | DACL ပြင်ခွင့် |
| `WRITE_OWNER` | `0x00080000` | ပိုင်ရှင် ပြောင်းခွင့် |
| `SYNCHRONIZE` | `0x00100000` | စောင့်ခွင့် |
| `FILE_ALL_ACCESS` | `0x001F01FF` | အကုန် |
| `GENERIC_READ` | `0x80000000` | ယေဘုယျ ဖတ် |
| `GENERIC_WRITE` | `0x40000000` | ယေဘုယျ ရေး |
| `GENERIC_EXECUTE` | `0x20000000` | ယေဘုယျ execute |
| `GENERIC_ALL` | `0x10000000` | ယေဘုယျ အကုန် |

## ShareAccess — FILE_SHARE_*

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `0` | `0x0` | မျှမသုံးနဲ့ |
| `FILE_SHARE_READ` | `0x1` | တခြားသူ ဖတ်ခွင့်ပေး |
| `FILE_SHARE_WRITE` | `0x2` | တခြားသူ ရေးခွင့်ပေး |
| `FILE_SHARE_DELETE` | `0x4` | တခြားသူ ဖျက်ခွင့်ပေး |

## CreateDisposition — FILE_* disposition

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `FILE_SUPERSEDE` | `0x0 (0)` | ရှိရင် အစားထိုး၊ မရှိရင် အသစ်လုပ် |
| `FILE_OPEN` | `0x1 (1)` | ရှိမှဖွင့် |
| `FILE_CREATE` | `0x2 (2)` | အသစ်ပဲ လုပ် (ရှိရင် ကျ) |
| `FILE_OPEN_IF` | `0x3 (3)` | ရှိရင် ဖွင့်၊ မရှိရင် အသစ်လုပ် |
| `FILE_OVERWRITE` | `0x4 (4)` | ရှိပြီးသားကို overwrite |
| `FILE_OVERWRITE_IF` | `0x5 (5)` | ရှိရင် overwrite၊ မရှိရင် အသစ်လုပ် |

## CreateOptions — FILE_* option flag များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `FILE_DIRECTORY_FILE` | `0x00000001` | Folder ဖြစ်ရမယ် |
| `FILE_WRITE_THROUGH` | `0x00000002` | Write-through |
| `FILE_SEQUENTIAL_ONLY` | `0x00000004` | အစဉ်လိုက် ပဲ |
| `FILE_NO_INTERMEDIATE_BUFFERING` | `0x00000008` | Buffer မသုံး |
| `FILE_SYNCHRONOUS_IO_ALERT` | `0x00000010` | Synchronous I/O (alert ရတယ်) |
| `FILE_SYNCHRONOUS_IO_NONALERT` | `0x00000020` | Synchronous I/O |
| `FILE_NON_DIRECTORY_FILE` | `0x00000040` | Folder မဟုတ်ရဘူး |
| `FILE_CREATE_TREE_CONNECTION` | `0x00000080` | Tree connection လုပ် |
| `FILE_COMPLETE_IF_OPLOCKED` | `0x00000100` | Oplock ရှိလည်း ပြီးအောင်လုပ် |
| `FILE_NO_EA_KNOWLEDGE` | `0x00000200` | EA မသိဘူး |
| `FILE_OPEN_REMOTE_INSTANCE` | `0x00000400` | Remote instance ဖွင့် |
| `FILE_RANDOM_ACCESS` | `0x00000800` | ကျပန်း ဖတ် |
| `FILE_DELETE_ON_CLOSE` | `0x00001000` | ပိတ်ရင် ဖျက် |
| `FILE_OPEN_BY_FILE_ID` | `0x00002000` | File ID နဲ့ ဖွင့် |
| `FILE_OPEN_FOR_BACKUP_INTENT` | `0x00004000` | Backup အတွက် ဖွင့် |
| `FILE_NO_COMPRESSION` | `0x00008000` | Compression မသုံး |
| `FILE_OPEN_REQUIRING_OPLOCK` | `0x00010000` | Oplock လိုတယ် |
| `FILE_DISALLOW_EXCLUSIVE` | `0x00020000` | Exclusive မရဘူး |
| `FILE_SESSION_AWARE` | `0x00040000` | Session aware |
| `FILE_RESERVE_OPFILTER` | `0x00100000` | Opfilter reserve |
| `FILE_OPEN_REPARSE_POINT` | `0x00200000` | Reparse point ကိုယ်တိုင် ဖွင့် |
| `FILE_OPEN_NO_RECALL` | `0x00400000` | Cloud က ပြန်မဆွဲနဲ့ |
| `FILE_OPEN_FOR_FREE_SPACE_QUERY` | `0x00800000` | နေရာလွတ် မေးဖို့ ဖွင့် |

## IoStatusBlock.Information — အဖြေ အမျိုးအစား

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `FILE_SUPERSEDED` | `0x0 (0)` | အစားထိုးလိုက်တယ် |
| `FILE_OPENED` | `0x1 (1)` | ဖွင့်လိုက်တယ် |
| `FILE_CREATED` | `0x2 (2)` | အသစ် လုပ်လိုက်တယ် |
| `FILE_OVERWRITTEN` | `0x3 (3)` | Overwrite လုပ်လိုက်တယ် |
| `FILE_EXISTS` | `0x4 (4)` | ရှိပြီးသား |
| `FILE_DOES_NOT_EXIST` | `0x5 (5)` | မရှိဘူး |
