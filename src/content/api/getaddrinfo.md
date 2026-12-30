---
name: getaddrinfo
dll: ws2_32.dll
header: ws2tcpip.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Hostname (ဥပမာ example.com) ကို IP address အဖြစ် ပြောင်းပေးတာ။ IPv4/IPv6 နှစ်ခုလုံး ကိုင်တွယ်ပေးလို့ ကိုယ်တိုင် sockaddr ဖြည့်တာထက် ဒါက ပိုစိတ်ချရတယ်။
why_use: >-
  Domain နာမည်နဲ့ connect လုပ်ချင်ရင်၊ server အတွက် address ပြင်ချင်ရင် သုံးတယ်။ Modern code မှာ inet_pton ထက် ဒါကို ဦးစားပေးတယ်။
related: [freeaddrinfo, connect, bind]
pitfalls:
  - "ရလာတဲ့ list ကို freeaddrinfo() နဲ့ ပြန်လွှတ်ရတယ် — free() မသုံးနဲ့။"
  - "Error က return code ကိုယ်တိုင်၊ WSAGetLastError မဟုတ်ဘူး။ gai_strerror နဲ့ စာသားပြောင်းလို့ရတယ်။"
keywords: [getaddrinfo, dns, hostname, ip ပြောင်း]
last_updated: "2026-12-30"
---

## Prototype

```c
int getaddrinfo(
  const char     *nodename,
  const char     *servname,
  const ADDRINFOA *hints,
  PADDRINFOA     *res
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| nodename | const char* | Hostname ဒါမှမဟုတ် IP စာသား။ Server အတွက်ဆို `NULL` + `AI_PASSIVE` |
| servname | const char* | Port နံပါတ် စာသား (`"8080"`) ဒါမှမဟုတ် service နာမည် (`"http"`) |
| hints | ADDRINFOA* | လိုချင်တဲ့ ပုံစံ — family, socktype စသည် |
| res | PADDRINFOA* | ရလဒ် list ပြန်ပေးမယ့်နေရာ |

## တန်ဖိုးများ

**[hints.ai_flags (AI_*), hints.ai_family / ai_socktype / ai_protocol, အဖြေ error code တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/getaddrinfo/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `PADDRINFOA` | addrinfo struct ရဲ့ လိပ်စာ — getaddrinfo က ဖြည့်ပေးတယ်၊ freeaddrinfo နဲ့ ပြန်လွှတ်ရတယ် |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| `addrinfo` | လိပ်စာအချက်အလက် struct — getaddrinfo က ဖြည့်ပေးတယ်၊ freeaddrinfo နဲ့ ပြန်လွှတ်ရတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် `0`၊ ကျရင် error code ကိုယ်တိုင် return ပြန်တယ်။

## Example

```c
addrinfo hints = {}, *res = NULL;
hints.ai_family = AF_UNSPEC;      /* IPv4/IPv6 နှစ်ခုလုံး */
hints.ai_socktype = SOCK_STREAM;
int r = getaddrinfo("example.com", "80", &hints, &res);
if (r != 0) { printf("fail: %d\n", r); return 1; }
/* res->ai_addr နဲ့ connect လုပ် */
freeaddrinfo(res);
```

