---
title: "ReplaceFileW တန်ဖိုးများ"
api: "ReplaceFileW"
slug_ref: "replacefilew"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwReplaceFlags — REPLACEFILE_* flag များ

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x0` | ပုံမှန် အစားထိုး |
| `REPLACEFILE_WRITE_THROUGH` | `0x00000001` | Disk အထိ ရေးပြီးမှ ပြန် |
| `REPLACEFILE_IGNORE_MERGE_ERRORS` | `0x00000002` | Attribute/ACL ပေါင်းတဲ့ error ကို လျစ်လျူရှု |
| `REPLACEFILE_IGNORE_ACL_ERRORS` | `0x00000004` | ACL error ကိုပဲ လျစ်လျူရှု |
