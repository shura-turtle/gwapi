---
title: "HttpOpenRequestW တန်ဖိုးများ"
api: "HttpOpenRequestW"
slug_ref: "httpopenrequestw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwFlags — INTERNET_FLAG_* အဓိကများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `INTERNET_FLAG_SECURE` | `0x00800000` | HTTPS သုံး |
| `INTERNET_FLAG_KEEP_CONNECTION` | `0x00400000` | Connection ဆက်ထား |
| `INTERNET_FLAG_NO_AUTO_REDIRECT` | `0x00200000` | Redirect မလိုက်နဲ့ |
| `INTERNET_FLAG_NO_COOKIES` | `0x00080000` | Cookie မသုံး |
| `INTERNET_FLAG_NO_AUTH` | `0x00040000` | Authentication မသုံး |
| `INTERNET_FLAG_RELOAD` | `0x80000000` | အသစ်ဆွဲ |
| `INTERNET_FLAG_NO_CACHE_WRITE` | `0x04000000` | Cache မရေး |
| `INTERNET_FLAG_IGNORE_CERT_DATE_INVALID` | `0x00002000` | Cert ရက်စွဲ လျစ်လျူရှု |
| `INTERNET_FLAG_IGNORE_CERT_CN_INVALID` | `0x00001000` | Cert နာမည် လျစ်လျူရှု |
