---
name: GetBestRoute
dll: iphlpapi.dll
header: iphlpapi.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  လိပ်စာတစ်ခုဆီ packet ပို့ရင် ဘယ် interface ကနေ၊ ဘယ် gateway (next hop)
  ဆီ ပို့ရမလဲ ဆိုတဲ့ အကောင်းဆုံး route ကို ပေးတာ။ Routing table ကို
  Windows ကိုယ်တိုင် ကြည့်ပြီး ရွေးပေးတယ်။
why_use: >-
  VPN/multi-homed စက်တွေမှာ “ဒီ လိပ်စာဆီ ဘယ် network ကနေ ထွက်မလဲ”
  သိချင်ရင် သုံးတယ်။
related: [GetAdaptersAddresses, GetNetworkParams, IcmpSendEcho]
pitfalls:
  - "dwSourceAddr ကို 0 ပေးရင် source ကို Windows က ရွေးပေးတယ်။"
  - "လိပ်စာတွေက network byte order နဲ့ DWORD — inet_addr နဲ့ ပြောင်းပြီး ပေး။"
  - "Route မရှိရင် ERROR_NETWORK_UNREACHABLE (1231) ကျတယ်။"
  - "IPv4 အတွက်ပဲ။ IPv6 ဆို GetBestRoute2 သုံး။"
keywords: [အကောင်းဆုံး route, next hop, gateway ရွေး]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD GetBestRoute(
  DWORD             dwDestAddr,
  DWORD             dwSourceAddr,
  PMIB_IPFORWARDROW pBestRoute
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwDestAddr | <span class="sal sal-in">[in]</span> | DWORD | သွားချင်တဲ့ IPv4 လိပ်စာ (network byte order) |
| dwSourceAddr | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | DWORD | Source လိပ်စာ။ Windows ရွေးခိုင်းချင်ရင် `0` |
| pBestRoute | <span class="sal sal-out">[out]</span> | PMIB_IPFORWARDROW | Route အဖြေ `MIB_IPFORWARDROW` လက်ခံမယ့်နေရာ |

## Values

**[MIB_IPFORWARDROW field တွေ၊ dwForwardType နဲ့ dwForwardProto တန်ဖိုးတွေ Values →](/gwapi/api/getbestroute/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| **Route** | Packet က ဘယ်လမ်းက သွားရမလဲ ဆိုတဲ့ စည်းမျဉ်း |
| **Next hop** | Packet ကို အရင် ပို့ရမယ့် နောက်တစ်ဆင့် စက် — ပုံမှန်အားဖြင့် router |
| **Metric** | Route ရဲ့ ကုန်ကျစရိတ် ကိန်း — Windows က အနည်းဆုံးကို ရွေးတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |

## Return value

အောင်မြင်ရင် `ERROR_SUCCESS` (0)၊ `pBestRoute` မှာ route ရတယ်။ ကျရင် error code ကိုယ်တိုင် ပြန်တယ် (`GetLastError` မဟုတ်ဘူး)။

## Example

```c
#include <winsock2.h>
#include <iphlpapi.h>
#include <stdio.h>
#pragma comment(lib, "iphlpapi.lib")
#pragma comment(lib, "ws2_32.lib")

MIB_IPFORWARDROW route;
DWORD rc = GetBestRoute(inet_addr("8.8.8.8"), 0, &route);
if (rc == ERROR_SUCCESS) {
    struct in_addr gw;
    gw.s_addr = route.dwForwardNextHop;
    printf("via %s on interface %lu\n",
           inet_ntoa(gw), route.dwForwardIfIndex);
}
```

## Malicious usage

**Attacker view** — Network configuration discovery (T1016) — malware က C2 server ဆီ ဘယ် gateway/interface ကနေ ထွက်မလဲ ကြိုစစ်တာမျိုး တွေ့ရတယ်။ ကိုယ်တိုင်က အန္တရာယ် နည်းတယ်။

**Defender view** — သီးသန့် event log မရှိဘူး။

Defense — Discovery chain ကို EDR မှာ စောင့်ကြည့်ပါ။
