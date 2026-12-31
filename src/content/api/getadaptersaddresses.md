---
name: GetAdaptersAddresses
dll: iphlpapi.dll
header: iphlpapi.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Adapter တစ်ခုချင်းစီရဲ့ လိပ်စာတွေ — IPv4 ရော IPv6 ရော၊ DNS server၊
  gateway၊ MAC၊ မြန်နှုန်း — အကုန်လုံးကို linked list အဖြစ် ပေးတဲ့
  ခေတ်မီနည်း။ GetAdaptersInfo ရဲ့ အစားထိုး။
why_use: >-
  စက်ရဲ့ IP လိပ်စာအကုန်၊ DNS/gateway အချက်တွေ လိုရင် ဒါကို သုံးတယ်။
  ipconfig က ပြတဲ့ အချက်တွေ အများစုက ဒီ API က လာတာ။
related: [GetAdaptersInfo, GetNetworkParams, ConvertInterfaceLuidToNameW, GetIfTable]
pitfalls:
  - "Buffer အရွယ်အစား ကြိုမသိနိုင်ဘူး — SizePointer ကို 0 ထားပြီး ခေါ်၊ ERROR_BUFFER_OVERFLOW (111) နဲ့ လိုတဲ့ အရွယ် ရတယ်။ Adapter ပြောင်းသွားရင် ထပ်ကြီးနိုင်လို့ loop နဲ့ ခေါ်ပါ။"
  - "Family ကို AF_UNSPEC ပေးရင် IPv4+IPv6 အကုန်၊ AF_INET ဆို IPv4 ပဲ၊ AF_INET6 ဆို IPv6 ပဲ။"
  - "Flags နဲ့ မလိုတဲ့ အချက်တွေ ကျော်ခိုင်းလို့ရတယ် — ဥပမာ GAA_FLAG_SKIP_DNS_SERVER။ Gateway လိုရင် GAA_FLAG_INCLUDE_GATEWAYS ထည့်ရတယ်။"
  - "လိပ်စာတွေက sockaddr ပုံစံနဲ့ ရတယ် — စာသားပြောင်းဖို့ inet_ntop သုံးပါ။"
keywords: [adapter လိပ်စာ, IPv6 လိပ်စာ, DNS server, GAA_FLAG]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD GetAdaptersAddresses(
  ULONG                 Family,
  ULONG                 Flags,
  PVOID                 Reserved,
  PIP_ADAPTER_ADDRESSES AdapterAddresses,
  PULONG                SizePointer
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| Family | <span class="sal sal-in">[in]</span> | ULONG | ဘယ် လိပ်စာ အမျိုးအစား လိုချင်လဲ — `AF_UNSPEC`/`AF_INET`/`AF_INET6` |
| Flags | <span class="sal sal-in">[in]</span> | ULONG | ဘာတွေ ထည့်ပေး/ကျော်ပေး ဆိုတဲ့ `GAA_FLAG_*` တွေ — Values မှာ ကြည့် |
| Reserved | <span class="sal sal-reserved">[reserved]</span> | PVOID | အမြဲ `NULL` ပေး |
| AdapterAddresses | <span class="sal sal-out">[out]</span> | PIP_ADAPTER_ADDRESSES | Adapter list လက်ခံမယ့် buffer။ အရွယ်မေးတုန်း `NULL` ရတယ် |
| SizePointer | <span class="sal sal-inout">[in, out]</span> | PULONG | ဝင်တုန်း buffer အရွယ် (byte)၊ ပြန်တုန်း လိုတဲ့/သုံးတဲ့ အရွယ် |

## Values

**[Family, Flags (GAA_FLAG_*) နဲ့ IP_ADAPTER_ADDRESSES field တွေ Values →](/gwapi/api/getadaptersaddresses/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| **Adapter** | Network ချိတ်တဲ့ ပစ္စည်း — Ethernet card၊ Wi-Fi၊ VPN virtual adapter စသဖြင့် |
| **Unicast** | ကိုယ့် စက်တစ်ခုတည်းအတွက်ပဲ ဖြစ်တဲ့ ပုံမှန် IP လိပ်စာ |
| **DNS server** | နာမည်ကို IP ပြောင်းပေးတဲ့ server |
| `sockaddr` | IP + port ကို သိမ်းတဲ့ structure။ စာသားပြောင်းဖို့ `inet_ntop` သုံး |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |

## Return value

အောင်မြင်ရင် `ERROR_SUCCESS` (0)။ Buffer မလောက်ရင် `ERROR_BUFFER_OVERFLOW` (111) နဲ့ လိုတဲ့ အရွယ် ပြန်တယ်။ လိပ်စာ မရှိရင် `ERROR_NO_DATA` (232)။

## Example

```c
#include <winsock2.h>
#include <iphlpapi.h>
#include <stdio.h>
#include <stdlib.h>
#pragma comment(lib, "iphlpapi.lib")

ULONG size = 0;
GetAdaptersAddresses(AF_UNSPEC, GAA_FLAG_INCLUDE_GATEWAYS,
                     NULL, NULL, &size);
IP_ADAPTER_ADDRESSES *list =
    (IP_ADAPTER_ADDRESSES*)malloc(size);
if (GetAdaptersAddresses(AF_UNSPEC, GAA_FLAG_INCLUDE_GATEWAYS,
        NULL, list, &size) == ERROR_SUCCESS) {
    for (IP_ADAPTER_ADDRESSES *a = list; a; a = a->Next)
        wprintf(L"%s  mtu %lu  type %lu\n",
                a->FriendlyName, a->Mtu, a->IfType);
}
free(list);
```

## Malicious usage

**Attacker view** — **Technique — System Network Configuration Discovery (T1016)။** IP/MAC/DNS/gateway အကုန်ကို တစ်ခါတည်း ရလို့ malware ရဲ့ စက် fingerprint နဲ့ sandbox စစ်တဲ့ အဆင့်မှာ အသုံးများတယ်။ MAC prefix က VM vendor ကို ဖော်ပြနိုင်တယ်။

**Defender view** — သီးသန့် event log မရှိဘူး။ Discovery API အစုလိုက် ခေါ်တာကို EDR မှာ ကြည့်ပါ။

Defense — Discovery chain ကို EDR behavior rule နဲ့ စောင့်ကြည့်ပါ။
