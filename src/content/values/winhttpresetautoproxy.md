---
title: "WinHttpResetAutoProxy တန်ဖိုးများ"
api: "WinHttpResetAutoProxy"
slug_ref: "winhttpresetautoproxy"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwFlags — WINHTTP_RESET_*

| Name | Hex | Meaning |
|---|---|---|
| `WINHTTP_RESET_STATE` | `0x00000001` | Auto-proxy state reset |
| `WINHTTP_RESET_SWPAD_CURRENT_NETWORK` | `0x00000002` | လက်ရှိ network ရဲ့ WPAD reset |
| `WINHTTP_RESET_SWPAD_ALL` | `0x00000004` | WPAD အကုန် reset |
| `WINHTTP_RESET_SCRIPT_CACHE` | `0x00000008` | PAC script cache ရှင်း |
| `WINHTTP_RESET_ALL` | `0x0000FFFF` | အကုန် reset |
| `WINHTTP_RESET_NOTIFY_NETWORK_CHANGED` | `0x00010000` | Network ပြောင်းကြောင်း အသိပေး |
| `WINHTTP_RESET_OUT_OF_PROC` | `0x00020000` | Process ပြင်ပမှာ လုပ် |
| `WINHTTP_RESET_DISCARD_RESOLVERS` | `0x00040000` | Resolver တွေ စွန့်ပစ် |
