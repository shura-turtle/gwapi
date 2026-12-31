---
title: "GetVolumeInformationW တန်ဖိုးများ"
api: "GetVolumeInformationW"
slug_ref: "getvolumeinformationw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## lpFileSystemFlags — အဓိက flag များ

| Name | Hex | Meaning |
|---|---|---|
| `FILE_CASE_SENSITIVE_SEARCH` | `0x00000001` | အကြီးအသေး ခွဲရှာနိုင်တယ် |
| `FILE_CASE_PRESERVED_NAMES` | `0x00000002` | အကြီးအသေး ထိန်းထားတယ် |
| `FILE_UNICODE_ON_DISK` | `0x00000004` | Unicode နာမည်တွေ သိမ်းနိုင်တယ် |
| `FILE_PERSISTENT_ACLS` | `0x00000008` | ACL တွေ ထိန်းထားတယ် |
| `FILE_SUPPORTS_ENCRYPTION` | `0x00020000` | EFS encryption ရတယ် |
| `FILE_SUPPORTS_REPARSE_POINTS` | `0x00000080` | Symlink/junction ရတယ် |
