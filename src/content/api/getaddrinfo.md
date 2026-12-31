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

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| nodename | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | const char* | Hostname ဒါမှမဟုတ် IP စာသား။ Server အတွက်ဆို `NULL` + `AI_PASSIVE` |
| servname | <span class="sal sal-in">[in]</span> | const char* | Port နံပါတ် စာသား (`"8080"`) ဒါမှမဟုတ် service နာမည် (`"http"`) |
| hints | <span class="sal sal-in">[in]</span> | ADDRINFOA* | လိုချင်တဲ့ ပုံစံ — family, socktype စသည် |
| res | <span class="sal sal-out">[out]</span> | PADDRINFOA* | ရလဒ် list ပြန်ပေးမယ့်နေရာ |

## Values

**[hints.ai_flags (AI_*), hints.ai_family / ai_socktype / ai_protocol, အဖြေ error code Values →](/gwapi/api/getaddrinfo/values/)**

## Terms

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



## Malicious usage

**Attacker view** — **Technique — C2 domain ရှာဖွေခြင်း (MITRE ATT&CK T1071.004 DNS, T1568 Dynamic Resolution)။** `getaddrinfo` က domain name ကို IP address အဖြစ် ပြောင်းပေးတဲ့ function ဖြစ်လို့ malware က C2 server ကို ချိတ်ခါနီးတိုင်း ဒါကို ခေါ်ရတယ်။ DGA သုံးတဲ့ malware က ကျပန်း domain ရာချီ ထုတ်ပြီး တစ်ခုချင်း resolve စမ်းတယ် — တိုက်ခိုက်သူက အဲဒီထဲက တစ်ခုကိုပဲ တကယ် မှတ်ပုံတင်ထားလို့ ကျန်တာတွေ fail ဖြစ်ပြီး တစ်ခုပဲ အောင်မြင်တယ်။ DNS ကိုယ်တိုင်ကိုလည်း data ခိုးပို့တဲ့ လမ်းကြောင်း (DNS tunneling, T1048.003) အဖြစ် သုံးနိုင်သေးတယ်။

**Defender view** — Sysmon Event ID 22 (DNSQuery) မှာ ကျပန်းစာလုံး domain အများကြီး၊ NXDOMAIN တွေ ဆက်တိုက်ပေါ်တာ၊ ရှည်လျားတဲ့ subdomain တွေက DGA / tunneling အချက်ပြပါ။ DNS server log မှာလည်း query ပမာဏ ပုံမှန်မဟုတ်တာကို ကြည့်ပါ။

Defense — DNS ကို ကိုယ်ပိုင် resolver ကိုသာ ဖြတ်ခိုင်းပြီး DGA detection ပါတဲ့ DNS filtering ကို ဖွင့်ထားပါ။
