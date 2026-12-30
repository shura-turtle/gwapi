---
title: "WinHttpOpen တန်ဖိုးများ"
api: "WinHttpOpen"
slug_ref: "winhttpopen"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwAccessType — WINHTTP_ACCESS_TYPE_*

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `WINHTTP_ACCESS_TYPE_DEFAULT_PROXY` | `0x0 (0)` | Default proxy (ခေတ်ဟောင်း) |
| `WINHTTP_ACCESS_TYPE_NO_PROXY` | `0x1 (1)` | Proxy မသုံး — တိုက်ရိုက် |
| `WINHTTP_ACCESS_TYPE_NAMED_PROXY` | `0x3 (3)` | သတ်မှတ်ထားတဲ့ proxy |
| `WINHTTP_ACCESS_TYPE_AUTOMATIC_PROXY` | `0x4 (4)` | အလိုအလျောက် proxy ရှာ |

## dwFlags — WINHTTP_FLAG_*

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `WINHTTP_FLAG_ASYNC` | `0x10000000` | Async လုပ်ဆောင်ချက် |
| `WINHTTP_FLAG_SECURE` | `0x00800000` | HTTPS (WinHttpOpenRequest မှာ) |
| `WINHTTP_FLAG_ESCAPE_PERCENT` | `0x00000004` | % ကို escape လုပ် |
| `WINHTTP_FLAG_NULL_CODEPAGE` | `0x00000008` | Codepage မသုံး |
| `WINHTTP_FLAG_ESCAPE_DISABLE` | `0x00000040` | Escape မလုပ်နဲ့ |
| `WINHTTP_FLAG_ESCAPE_DISABLE_QUERY` | `0x00000080` | Query မှာ escape မလုပ်နဲ့ |
| `WINHTTP_FLAG_BYPASS_PROXY_CACHE` | `0x00000100` | Proxy cache ကျော် |
| `WINHTTP_FLAG_REFRESH` | `0x00000100` | အသစ်ဆွဲ |
| `WINHTTP_FLAG_SECURE_DEFAULTS` | `0x30000000` | လုံခြုံတဲ့ default တွေ သုံး |
