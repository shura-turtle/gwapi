---
name: GetNetworkParams
dll: iphlpapi.dll
header: iphlpapi.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  စက်ရဲ့ network အခြေခံ အချက်တွေ — host name၊ domain name၊ DNS server
  စာရင်း၊ routing/proxy/DNS ဖွင့်ထားလား — ကို FIXED_INFO structure
  တစ်ခုတည်းနဲ့ ပေးတာ။
why_use: >-
  DNS server တွေ ဘာတွေလဲ၊ စက် host name က ဘာလဲ အမြန် သိချင်ရင် သုံးတယ်။
  Adapter အလိုက် အသေးစိတ်လိုရင် GetAdaptersAddresses က ပိုကောင်းတယ်။
related: [GetAdaptersAddresses, GetAdaptersInfo, GetBestRoute]
pitfalls:
  - "Buffer မလောက်ရင် ERROR_BUFFER_OVERFLOW (111) နဲ့ pOutBufLen မှာ လိုတဲ့ အရွယ် ပြန်တယ်။"
  - "DNS server စာရင်းက DnsServerList ကနေ Next နဲ့ ဆက်ထားတဲ့ linked list — စာသားအဖြစ် ရတယ်။"
  - "HostName/DomainName က char စာသား (Unicode မဟုတ်ဘူး)။"
keywords: [DNS server စာရင်း, host name, FIXED_INFO]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD GetNetworkParams(
  PFIXED_INFO pFixedInfo,
  PULONG      pOutBufLen
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| pFixedInfo | <span class="sal sal-out">[out]</span> | PFIXED_INFO | အဖြေ `FIXED_INFO` လက်ခံမယ့် buffer။ အရွယ်မေးတုန်း `NULL` ရတယ် |
| pOutBufLen | <span class="sal sal-inout">[in, out]</span> | PULONG | ဝင်တုန်း buffer အရွယ် (byte)၊ ပြန်တုန်း လိုတဲ့/သုံးတဲ့ အရွယ် |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး.

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `HostName / DomainName` | `char[]` | စက်နာမည်နဲ့ domain နာမည် |
| `DnsServerList` | `IP_ADDR_STRING list` | DNS server စာရင်း (စာသား၊ linked list) |
| `BROADCAST_NODETYPE` | `1` | NodeType — broadcast နည်း |
| `PEER_TO_PEER_NODETYPE` | `2` | NodeType — peer-to-peer |
| `MIXED_NODETYPE` | `4` | NodeType — ရောနှော |
| `HYBRID_NODETYPE` | `8` | NodeType — hybrid (ပုံမှန်) |
| `EnableRouting / EnableProxy / EnableDns` | `UINT` | Routing/proxy/DNS ဖွင့်ထားလား (0/1) |
| `ERROR_BUFFER_OVERFLOW` | `111` | Buffer မလောက်ဘူး — pOutBufLen မှာ လိုတဲ့ အရွယ် |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| **Host name** | Network ပေါ်က စက်ရဲ့ နာမည် |
| **DNS server** | နာမည်ကို IP ပြောင်းပေးတဲ့ server |
| **Domain** | စက်တွေ စုထားတဲ့ အဖွဲ့နာမည် — ကုမ္ပဏီ network မှာ တွေ့ရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |

## Return value

အောင်မြင်ရင် `ERROR_SUCCESS` (0)။ Buffer မလောက်ရင် `ERROR_BUFFER_OVERFLOW` (111) နဲ့ လိုတဲ့ အရွယ် ပြန်တယ်။

## Example

```c
#include <winsock2.h>
#include <iphlpapi.h>
#include <stdio.h>
#include <stdlib.h>
#pragma comment(lib, "iphlpapi.lib")

ULONG size = 0;
GetNetworkParams(NULL, &size);
FIXED_INFO *info = (FIXED_INFO*)malloc(size);
if (GetNetworkParams(info, &size) == ERROR_SUCCESS) {
    printf("host %s.%s\n", info->HostName, info->DomainName);
    for (IP_ADDR_STRING *d = &info->DnsServerList; d; d = d->Next)
        printf("dns %s\n", d->IpAddress.String);
}
free(info);
```

## Malicious usage

**Attacker view** — System Network Configuration Discovery (T1016) — host/domain/DNS အချက်တွေက စက်က ကုမ္ပဏီ domain ထဲမှာလား၊ ဘယ် DNS သုံးနေလဲ ဖော်ပြတယ်။

**Defender view** — သီးသန့် event log မရှိဘူး။

Defense — Discovery chain ကို EDR မှာ စောင့်ကြည့်ပါ။
