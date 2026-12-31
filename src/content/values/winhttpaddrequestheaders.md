---
title: "WinHttpAddRequestHeaders တန်ဖိုးများ"
api: "WinHttpAddRequestHeaders"
slug_ref: "winhttpaddrequestheaders"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwModifiers — WINHTTP_ADDREQ_FLAG_*

| Name | Hex | Meaning |
|---|---|---|
| `WINHTTP_ADDREQ_FLAG_ADD_IF_NEW` | `0x10000000` | Header မရှိသေးမှ ထည့် |
| `WINHTTP_ADDREQ_FLAG_ADD` | `0x20000000` | Header ထပ်ထည့် |
| `WINHTTP_ADDREQ_FLAG_COALESCE_WITH_COMMA` | `0x40000000` | ရှိပြီးသားနဲ့ comma ခြားပြီး ပေါင်း |
| `WINHTTP_ADDREQ_FLAG_COALESCE_WITH_SEMICOLON` | `0x01000000` | ရှိပြီးသားနဲ့ semicolon ခြားပြီး ပေါင်း |
| `WINHTTP_ADDREQ_FLAG_COALESCE` | `0x40000000` | COALESCE_WITH_COMMA နဲ့ တူ |
| `WINHTTP_ADDREQ_FLAG_REPLACE` | `0x80000000` | ရှိပြီးသားကို အစားထိုး (value မပါရင် ဖျက်) |
