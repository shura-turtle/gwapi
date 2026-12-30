---
title: "WinHttpSendRequest တန်ဖိုးများ"
api: "WinHttpSendRequest"
slug_ref: "winhttpsendrequest"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## HTTP status code အဓိကများ (အဖြေမှာ ပါတယ်)

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `200 OK` | `0xC8` | အောင်မြင်တယ် |
| `201 Created` | `0xC9` | ဖန်တီးပြီးပြီ |
| `204 No Content` | `0xCC` | Data မရှိ |
| `301 Moved Permanently` | `0x12D` | အမြဲ ရွှေ့သွားပြီ |
| `302 Found` | `0x12E` | ခဏ ရွှေ့ထားတယ် |
| `304 Not Modified` | `0x130` | မပြောင်းဘူး (cache သုံး) |
| `400 Bad Request` | `0x190` | Request မမှန်ဘူး |
| `401 Unauthorized` | `0x191` | Login လိုတယ် |
| `403 Forbidden` | `0x193` | ခွင့်မပြုဘူး |
| `404 Not Found` | `0x194` | မတွေ့ဘူး |
| `405 Method Not Allowed` | `0x195` | Method မရဘူး |
| `408 Request Timeout` | `0x198` | အချိန်ကုန်ပြီ |
| `429 Too Many Requests` | `0x1AD` | Request များလွန်းတယ် |
| `500 Internal Server Error` | `0x1F4` | Server error |
| `502 Bad Gateway` | `0x1F6` | Gateway error |
| `503 Service Unavailable` | `0x1F7` | Service မရသေးဘူး |
| `504 Gateway Timeout` | `0x1F8` | Gateway timeout |
