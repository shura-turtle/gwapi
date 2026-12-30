---
name: freeaddrinfo
dll: ws2_32.dll
header: ws2tcpip.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  getaddrinfo က ပြန်ပေးတဲ့ address list ကို ပြန်လွှတ်တာ။
why_use: >-
  getaddrinfo တစ်ခါခေါ်ရင် freeaddrinfo တစ်ခါ ပြန်ခေါ်ရတယ်။ မလွှတ်ရင် memory leak ဖြစ်တယ်။
related: [getaddrinfo]
pitfalls:
  - "free() နဲ့ မလွှတ်နဲ့ — list ကို Winsock က ဆောက်ထားတာ၊ သူ့ဟာနဲ့ပဲ လွှတ်ရတယ်။"
keywords: [freeaddrinfo, memory လွှတ်]
last_updated: "2026-12-30"
---

## Prototype

```c
void freeaddrinfo(
  PADDRINFOA pAddrInfo
);
```

## တန်ဖိုးများ

**[hints.ai_flags (AI_*), hints.ai_family / ai_socktype / ai_protocol, အဖြေ error code တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/freeaddrinfo/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `PADDRINFOA` | addrinfo struct ရဲ့ လိပ်စာ — getaddrinfo က ဖြည့်ပေးတယ်၊ freeaddrinfo နဲ့ ပြန်လွှတ်ရတယ် |

## Return value

မရှိဘူး (void)။

## Example

```c
freeaddrinfo(res);
res = NULL;
```

