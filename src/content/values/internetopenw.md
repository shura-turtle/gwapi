---
title: "InternetOpenW တန်ဖိုးများ"
api: "InternetOpenW"
slug_ref: "internetopenw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwAccessType — INTERNET_OPEN_TYPE_*

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `INTERNET_OPEN_TYPE_PRECONFIG` | `0x0 (0)` | Registry က setting သုံး (ပုံမှန်) |
| `INTERNET_OPEN_TYPE_DIRECT` | `0x1 (1)` | Proxy မသုံးဘဲ တိုက်ရိုက် |
| `INTERNET_OPEN_TYPE_PROXY` | `0x3 (3)` | သတ်မှတ်ထားတဲ့ proxy သုံး |
| `INTERNET_OPEN_TYPE_PRECONFIG_WITH_NO_AUTOPROXY` | `0x4 (4)` | Preconfig ဒါပေမယ့် auto-proxy မသုံး |

## dwFlags — INTERNET_FLAG_* အဓိကများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `INTERNET_FLAG_ASYNC` | `0x10000000` | Async လုပ်ဆောင်ချက် |
| `INTERNET_FLAG_FROM_CACHE` | `0x01000000` | Cache ကနေပဲ ယူ |
| `INTERNET_FLAG_OFFLINE` | `0x01000000` | Offline mode |
| `INTERNET_FLAG_MAKE_PERSISTENT` | `0x02000000` | Cache မှာ အမြဲထား |
| `INTERNET_FLAG_NO_CACHE_WRITE` | `0x04000000` | Cache ထဲ မရေးနဲ့ |
| `INTERNET_FLAG_DONT_CACHE` | `0x04000000` | Cache မသုံး |
| `INTERNET_FLAG_SECURE` | `0x00800000` | HTTPS/TLS သုံး |
| `INTERNET_FLAG_KEEP_CONNECTION` | `0x00400000` | Connection ဆက်ထား |
| `INTERNET_FLAG_NO_AUTO_REDIRECT` | `0x00200000` | Redirect ကို အလိုအလျောက် မလိုက်နဲ့ |
| `INTERNET_FLAG_READ_PREFETCH` | `0x00100000` | ကြိုဖတ်ထား |
| `INTERNET_FLAG_NO_COOKIES` | `0x00080000` | Cookie မသုံး |
| `INTERNET_FLAG_NO_AUTH` | `0x00040000` | Authentication မသုံး |
| `INTERNET_FLAG_CACHE_IF_NET_FAIL` | `0x00010000` | Network ကျရင် cache သုံး |
| `INTERNET_FLAG_IGNORE_REDIRECT_TO_HTTP` | `0x00008000` | HTTPS ကနေ HTTP redirect လျစ်လျူရှု |
| `INTERNET_FLAG_IGNORE_REDIRECT_TO_HTTPS` | `0x00004000` | HTTP ကနေ HTTPS redirect လျစ်လျူရှု |
| `INTERNET_FLAG_IGNORE_CERT_DATE_INVALID` | `0x00002000` | Certificate ရက်စွဲ မှားလည်း လျစ်လျူရှု |
| `INTERNET_FLAG_IGNORE_CERT_CN_INVALID` | `0x00001000` | Certificate နာမည် မှားလည်း လျစ်လျူရှု |
| `INTERNET_FLAG_RESYNCHRONIZE` | `0x00000800` | Cache ပြန်စစ် |
| `INTERNET_FLAG_HYPERLINK` | `0x00000400` | Hyperlink ကနေ လာတာ |
| `INTERNET_FLAG_NO_UI` | `0x00000200` | Dialog မပြနဲ့ |
| `INTERNET_FLAG_PRAGMA_NOCACHE` | `0x00000100` | Proxy cache မသုံး |
| `INTERNET_FLAG_CACHE_ASYNC` | `0x00000080` | Async cache |
| `INTERNET_FLAG_FORMS_SUBMIT` | `0x00000040` | Form submit |
| `INTERNET_FLAG_NEED_FILE` | `0x00000010` | Cache ဖိုင် လိုတယ် |
| `INTERNET_FLAG_MUST_CACHE_REQUEST` | `0x00000010` | Cache လုပ်ရမယ် |
| `INTERNET_FLAG_RELOAD` | `0x80000000` | Cache မသုံးဘဲ အသစ်ဆွဲ |
