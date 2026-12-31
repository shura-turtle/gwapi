---
name: IcmpSendEcho
dll: iphlpapi.dll
header: icmpapi.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Ping တစ်ခု ပို့ပြီး အဖြေ စောင့်တာ — တစ်ဖက်စက် ရှိမရှိ၊ ဘယ်လောက် ကြာလဲ
  (round-trip time)၊ TTL ဘယ်လောက်နဲ့ ပြန်လာလဲ သိရတယ်။
why_use: >-
  Program ထဲကနေ စက်တစ်လုံး အသက်ရှင်နေလား စစ်ချင်ရင် ping.exe ကို မခေါ်ဘဲ
  ဒီ API နဲ့ တိုက်ရိုက် စစ်တယ်။
related: [IcmpCreateFile, GetBestRoute, inet_pton]
pitfalls:
  - "ReplyBuffer အရွယ်က အနည်းဆုံး sizeof(ICMP_ECHO_REPLY) + RequestSize + 8 ဖြစ်ရတယ် — သေးရင် အဖြေ မဆန့်ဘူး။"
  - "DestinationAddress က network byte order နဲ့ IPAddr (DWORD) — inet_pton/inet_addr နဲ့ ပြောင်းပြီး ပေး။"
  - "ပြန်တန်ဖိုးက ရတဲ့ reply အရေအတွက်။ 0 ဆိုရင် ကျတယ် — GetLastError နဲ့ ReplyBuffer ထဲက Status ကို ကြည့် (IP_REQ_TIMED_OUT ဆို အဖြေ မလာဘူး)။"
  - "Timeout က millisecond။ Firewall က ICMP ပိတ်ထားရင် စက်ရှိပေမယ့် အဖြေ မလာဘူး။"
keywords: [ping ပို့, echo request, round trip time]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD IcmpSendEcho(
  HANDLE                 IcmpHandle,
  IPAddr                 DestinationAddress,
  LPVOID                 RequestData,
  WORD                   RequestSize,
  PIP_OPTION_INFORMATION RequestOptions,
  LPVOID                 ReplyBuffer,
  DWORD                  ReplySize,
  DWORD                  Timeout
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| IcmpHandle | <span class="sal sal-in">[in]</span> | HANDLE | `IcmpCreateFile` ကရတဲ့ ICMP handle |
| DestinationAddress | <span class="sal sal-in">[in]</span> | IPAddr | Ping ပို့မယ့် IPv4 လိပ်စာ (network byte order) |
| RequestData | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | ပို့မယ့် data။ မလိုရင် `NULL` |
| RequestSize | <span class="sal sal-in">[in]</span> | WORD | RequestData အရွယ် (byte) |
| RequestOptions | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PIP_OPTION_INFORMATION | TTL/TOS လို option တွေ။ ပုံမှန်ဆို `NULL` |
| ReplyBuffer | <span class="sal sal-out">[out]</span> | LPVOID | အဖြေ `ICMP_ECHO_REPLY` လက်ခံမယ့် buffer |
| ReplySize | <span class="sal sal-in">[in]</span> | DWORD | ReplyBuffer အရွယ် (byte) |
| Timeout | <span class="sal sal-in">[in]</span> | DWORD | အဖြေ စောင့်မယ့် အချိန် (millisecond) |

## Values

**[Reply Status (IP_*) တန်ဖိုးတွေနဲ့ ICMP_ECHO_REPLY field တွေ Values →](/gwapi/api/icmpsendecho/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`IcmpHandle`** — ICMP handle အမျိုးအစား။ ရတဲ့နေရာ: `IcmpCreateFile`။ သုံးပြီးရင် `IcmpCloseHandle` နဲ့ ပိတ်ရတယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — handle အမျိုးအစား မတူရင် နံပါတ်တူနေရင်တောင် error ကျတယ်။
- အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ် |
| **ICMP** | Ping လို network စစ်ဆေးတဲ့ message တွေ ပို့တဲ့ protocol |
| **TTL** | Packet တစ်ခု ဖြတ်သွားနိုင်တဲ့ router အရေအတွက် အကန့်အသတ် — ကုန်ရင် packet ပစ်တယ် |
| **Round-trip time** | Packet သွားပြီး ပြန်လာတဲ့ စုစုပေါင်း ကြာချိန် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |

## Return value

ရတဲ့ reply အရေအတွက် ပြန်တယ် (ပုံမှန် 1)။ ကျရင် `0` + `GetLastError()`၊ အသေးစိတ်က `ReplyBuffer` ထဲက `Status` မှာ ရှိတယ်။

## Example

```c
#include <winsock2.h>
#include <iphlpapi.h>
#include <icmpapi.h>
#include <stdio.h>
#pragma comment(lib, "iphlpapi.lib")
#pragma comment(lib, "ws2_32.lib")

HANDLE icmp = IcmpCreateFile();
char data[] = "hello";
char reply[sizeof(ICMP_ECHO_REPLY) + sizeof(data) + 8];
DWORD n = IcmpSendEcho(icmp, inet_addr("8.8.8.8"),
    data, sizeof(data), NULL, reply, sizeof(reply), 1000);
if (n) {
    ICMP_ECHO_REPLY *r = (ICMP_ECHO_REPLY*)reply;
    printf("reply in %lu ms, status %lu\n",
           r->RoundTripTime, r->Status);
}
IcmpCloseHandle(icmp);
```

## Malicious usage

**Attacker view** — **Technique — Network Service Discovery (T1046) ရဲ့ အခြေခံ ping sweep။** IP range တစ်ခုလုံးကို တစ်ခုချင်း ping လုပ်ပြီး အသက်ရှင်တဲ့ စက်တွေ စာရင်း ဆောက်တာ lateral movement မတိုင်ခင် အဆင့်မှာ တွေ့ရတယ်။

**Defender view** — ICMP echo တွေ အများကြီး အစဉ်လိုက် ထွက်နေရင် network monitoring မှာ ပေါ်တယ်။

Defense — Firewall/IDS မှာ ping sweep ပုံစံကို alert လုပ်ထားပါ။
