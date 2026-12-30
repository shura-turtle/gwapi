---
title: "CryptBinaryToStringW တန်ဖိုးများ"
api: "CryptBinaryToStringW"
slug_ref: "cryptbinarytostringw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwFlags — CRYPT_STRING_* အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `CRYPT_STRING_BASE64HEADER` | `0x00000000` | Base64 + header (-----BEGIN-----) |
| `CRYPT_STRING_BASE64` | `0x00000001` | Base64 ပဲ |
| `CRYPT_STRING_BINARY` | `0x00000002` | Binary |
| `CRYPT_STRING_BASE64REQUESTHEADER` | `0x00000003` | Base64 request header |
| `CRYPT_STRING_HEX` | `0x00000004` | Hex စာသား |
| `CRYPT_STRING_HEXASCII` | `0x00000005` | Hex + ASCII |
| `CRYPT_STRING_BASE64_ANY` | `0x00000006` | Base64 အမျိုးမျိုး |
| `CRYPT_STRING_ANY` | `0x00000007` | ဘယ် format မဆို |
| `CRYPT_STRING_HEX_ANY` | `0x00000008` | Hex အမျိုးမျိုး |
| `CRYPT_STRING_BASE64X509CRLHEADER` | `0x00000009` | Base64 X509 CRL header |
| `CRYPT_STRING_HEXADDR` | `0x0000000A` | Hex + address |
| `CRYPT_STRING_HEXASCIIADDR` | `0x0000000B` | Hex + ASCII + address |
| `CRYPT_STRING_HEXRAW` | `0x0000000C` | Hex raw |
| `CRYPT_STRING_STRICT` | `0x20000000` | တင်းကြပ်စွာ စစ် |
| `CRYPT_STRING_NOCRLF` | `0x40000000` | CRLF မထည့်နဲ့ |
| `CRYPT_STRING_NOCR` | `0x80000000` | CR မထည့်နဲ့ |
