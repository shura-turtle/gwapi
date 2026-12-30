---
title: "NtFsControlFile တန်ဖိုးများ"
api: "NtFsControlFile"
slug_ref: "ntfscontrolfile"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## FsControlCode — အသုံးများတဲ့ FSCTL များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `FSCTL_GET_REPARSE_POINT` | `0x000900A8` | Reparse point data ဖတ် (symlink/junction target) |
| `FSCTL_SET_REPARSE_POINT` | `0x000900A4` | Reparse point သတ်မှတ် |
| `FSCTL_DELETE_REPARSE_POINT` | `0x000900AC` | Reparse point ဖျက် |
| `FSCTL_SET_SPARSE` | `0x000900C4` | Sparse ဖိုင် ဖြစ်/မဖြစ် |
| `FSCTL_SET_ZERO_DATA` | `0x000980C8` | နေရာကွက်ကို သုည ဖြစ် (sparse တွင်း) |
| `FSCTL_QUERY_ALLOCATED_RANGES` | `0x000940CF` | တကယ် ခွဲထားတဲ့ အပိုင်းတွေ မေး |
| `FSCTL_GET_COMPRESSION` | `0x0009003C` | Compression အခြေအနေ မေး |
| `FSCTL_SET_COMPRESSION` | `0x0009C040` | Compression သတ်မှတ် |
| `FSCTL_REQUEST_OPLOCK_LEVEL_1` | `0x00090000` | Oplock တောင်း |
| `FSCTL_LOCK_VOLUME` | `0x00090018` | Volume lock ချ |
| `FSCTL_DISMOUNT_VOLUME` | `0x00090020` | Volume ဖြုတ် |
| `FSCTL_IS_VOLUME_MOUNTED` | `0x00090028` | Volume တပ်ထားလား |
| `FSCTL_GET_NTFS_VOLUME_DATA` | `0x00090064` | NTFS volume data |
| `FSCTL_GET_RETRIEVAL_POINTERS` | `0x00090073` | ဖိုင်ရဲ့ disk cluster မြေပုံ |
| `FSCTL_ENUM_USN_DATA` | `0x000900B3` | USN journal စာရင်း |
| `FSCTL_READ_USN_JOURNAL` | `0x000900BB` | USN journal ဖတ် |
| `FSCTL_QUERY_USN_JOURNAL` | `0x000900F4` | USN journal အခြေအနေ မေး |
| `FSCTL_SET_OBJECT_ID` | `0x00090098` | Object ID သတ်မှတ် |
| `FSCTL_GET_OBJECT_ID` | `0x0009009C` | Object ID ဖတ် |
