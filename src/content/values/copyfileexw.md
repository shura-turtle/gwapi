---
title: "CopyFileExW တန်ဖိုးများ"
api: "CopyFileExW"
slug_ref: "copyfileexw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwCopyFlags — COPY_FILE_* flag အကုန်

| Name | Hex | Meaning |
|---|---|---|
| `COPY_FILE_FAIL_IF_EXISTS` | `0x00000001` | ဖိုင်ရှိပြီးသားဆို ကျ (အစားမထိုး) |
| `COPY_FILE_RESTARTABLE` | `0x00000002` | ရပ်သွားရင် ဆက်ကူးလို့ရအောင် မှတ်ထား |
| `COPY_FILE_OPEN_SOURCE_FOR_WRITE` | `0x00000004` | မူရင်းဖိုင်ကို write အတွက်ပါ ဖွင့် |
| `COPY_FILE_ALLOW_DECRYPTED_DESTINATION` | `0x00000008` | Encrypted ဖိုင်ကို decrypted အဖြစ် ကူးခွင့်ပြု |
| `COPY_FILE_COPY_SYMLINK` | `0x00000800` | Symlink ကို link အတိုင်း ကူး (ပစ်မှတ်ကို မကူး) |
| `COPY_FILE_NO_BUFFERING` | `0x00001000` | Buffer မသုံးဘဲ ကူး (ဖိုင်ကြီးရင် မြန်နိုင်တယ်) |
