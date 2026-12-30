---
title: "InternetConnectW တန်ဖိုးများ"
api: "InternetConnectW"
slug_ref: "internetconnectw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwService — INTERNET_SERVICE_*

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `INTERNET_SERVICE_FTP` | `0x1 (1)` | FTP |
| `INTERNET_SERVICE_GOPHER` | `0x2 (2)` | Gopher (ခေတ်ဟောင်း) |
| `INTERNET_SERVICE_HTTP` | `0x3 (3)` | HTTP/HTTPS |

## nServerPort — ပုံမှန် port များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `INTERNET_DEFAULT_FTP_PORT` | `0x15 (21)` | FTP |
| `INTERNET_DEFAULT_GOPHER_PORT` | `0x46 (70)` | Gopher |
| `INTERNET_DEFAULT_HTTP_PORT` | `0x50 (80)` | HTTP |
| `INTERNET_DEFAULT_HTTPS_PORT` | `0x01BB (443)` | HTTPS |
| `INTERNET_DEFAULT_SOCKS_PORT` | `0x0438 (1080)` | SOCKS proxy |
| `INTERNET_INVALID_PORT_NUMBER` | `0x0 (0)` | Port မမှန်ဘူး |
