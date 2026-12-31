---
title: "WinHttpGetProxyForUrl တန်ဖိုးများ"
api: "WinHttpGetProxyForUrl"
slug_ref: "winhttpgetproxyforurl"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## WINHTTP_AUTOPROXY_OPTIONS.dwFlags — WINHTTP_AUTOPROXY_*

| Name | Hex | Meaning |
|---|---|---|
| `WINHTTP_AUTOPROXY_AUTO_DETECT` | `0x00000001` | WPAD နဲ့ အလိုအလျောက် ရှာ |
| `WINHTTP_AUTOPROXY_CONFIG_URL` | `0x00000002` | ပေးထားတဲ့ PAC URL သုံး |
| `WINHTTP_AUTOPROXY_HOST_KEEPCASE` | `0x00000004` | Host နာမည် case မပြောင်းနဲ့ |
| `WINHTTP_AUTOPROXY_HOST_LOWERCASE` | `0x00000008` | Host နာမည်ကို lowercase လုပ် |
| `WINHTTP_AUTOPROXY_ALLOW_AUTOCONFIG` | `0x00000100` | Auto-config ခွင့်ပြု |
| `WINHTTP_AUTOPROXY_ALLOW_STATIC` | `0x00000200` | Static proxy ခွင့်ပြု |
| `WINHTTP_AUTOPROXY_RUN_INPROCESS` | `0x00010000` | PAC ကို process ထဲမှာ run |
| `WINHTTP_AUTOPROXY_RUN_OUTPROCESS_ONLY` | `0x00020000` | PAC ကို process ပြင်ပမှာပဲ run |
| `WINHTTP_AUTOPROXY_NO_DIRECTACCESS` | `0x00040000` | Direct access မပေး |
| `WINHTTP_AUTOPROXY_NO_CACHE_CLIENT` | `0x00080000` | Client cache မသုံး |
| `WINHTTP_AUTOPROXY_NO_CACHE_SVC` | `0x00100000` | Service cache မသုံး |
| `WINHTTP_AUTOPROXY_SORT_RESULTS` | `0x00400000` | ရလဒ်တွေကို စီစဉ် |

## dwAutoDetectFlags — WINHTTP_AUTO_DETECT_TYPE_*

| Name | Hex | Meaning |
|---|---|---|
| `WINHTTP_AUTO_DETECT_TYPE_DHCP` | `0x00000001` | DHCP ကနေ PAC URL ရှာ |
| `WINHTTP_AUTO_DETECT_TYPE_DNS_A` | `0x00000002` | DNS (wpad) ကနေ PAC URL ရှာ |
