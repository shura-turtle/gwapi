---
title: "WinHttpOpenRequest တန်ဖိုးများ"
api: "WinHttpOpenRequest"
slug_ref: "winhttpopenrequest"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwFlags — WINHTTP_FLAG_*

| Name | Hex | Meaning |
|---|---|---|
| `WINHTTP_FLAG_SECURE` | `0x00800000` | HTTPS (TLS) သုံး |
| `WINHTTP_FLAG_ESCAPE_PERCENT` | `0x00000004` | % ကို escape လုပ် |
| `WINHTTP_FLAG_NULL_CODEPAGE` | `0x00000008` | Codepage မသုံး |
| `WINHTTP_FLAG_ESCAPE_DISABLE` | `0x00000040` | Escape မလုပ်နဲ့ |
| `WINHTTP_FLAG_ESCAPE_DISABLE_QUERY` | `0x00000080` | Query မှာ escape မလုပ်နဲ့ |
| `WINHTTP_FLAG_BYPASS_PROXY_CACHE` | `0x00000100` | Proxy cache ကျော် |
| `WINHTTP_FLAG_REFRESH` | `0x00000100` | အသစ်ဆွဲ (BYPASS_PROXY_CACHE နဲ့ တူ) |
| `WINHTTP_FLAG_AUTOMATIC_CHUNKING` | `0x00000200` | Chunked transfer အလိုအလျောက် |
