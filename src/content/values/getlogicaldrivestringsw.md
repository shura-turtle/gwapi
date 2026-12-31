---
title: "GetLogicalDriveStringsW တန်ဖိုးများ"
api: "GetLogicalDriveStringsW"
slug_ref: "getlogicaldrivestringsw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## Buffer ပုံစံ

| Name | Hex | Meaning |
|---|---|---|
| `C:\<NUL>D:\<NUL><NUL>` | `—` | Drive တစ်ခုချင်းစီ `\0` ခြား၊ အဆုံးမှာ `\0` အပို တစ်ခု |
| `MAX_PATH` | `260` | ပုံမှန် buffer အရွယ် — drive ၂၆ ခုလုံး လောက်တယ် |
