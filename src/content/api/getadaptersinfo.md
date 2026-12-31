---
name: GetAdaptersInfo
dll: iphlpapi.dll
header: iphlpapi.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Network adapter တစ်ခုချင်းစီရဲ့ IPv4 အချက်တွေ — IP လိပ်စာ၊ gateway၊ DHCP
  server၊ MAC လိပ်စာ — ကို linked list အဖြစ် ပေးတာ။ အဟောင်းနည်း ဖြစ်ပြီး
  IPv6 မပါဘူး — အသစ်ရေးရင် GetAdaptersAddresses ကို သုံးပါ။
why_use: >-
  စက်ရဲ့ IPv4 လိပ်စာနဲ့ gateway ကို အမြန်ရှာချင်တဲ့ program အဟောင်းတွေမှာ
  တွေ့ရတယ်။
related: [GetAdaptersAddresses, GetNetworkParams, GetBestRoute]
pitfalls:
  - "Buffer အရွယ်အစား ကြိုမသိနိုင်ဘူး — အရင် pOutBufLen ကို 0 ထားပြီး ခေါ်၊ ERROR_BUFFER_OVERFLOW (111) နဲ့ လိုတဲ့ အရွယ် ပြန်ရတယ်။ အဲဒီအရွယ်နဲ့ malloc လုပ်ပြီး ထပ်ခေါ်ရတယ်။"
  - "IPv4 ပဲ ရတယ်။ IPv6 လိုရင် GetAdaptersAddresses သုံး။"
  - "IP လိပ်စာတွေက စာသားအဖြစ် ရတယ် (IpAddress.String) — ကိန်းအဖြစ် လိုရင် inet_pton နဲ့ ပြောင်း။"
  - "Adapter တွေက Next pointer နဲ့ ဆက်ထားတဲ့ linked list — နောက်ဆုံး Next က NULL။"
keywords: [adapter စာရင်း, IPv4 လိပ်စာ, gateway, MAC လိပ်စာ]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD GetAdaptersInfo(
  PIP_ADAPTER_INFO pAdapterInfo,
  PULONG           pOutBufLen
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| pAdapterInfo | <span class="sal sal-out">[out]</span> | PIP_ADAPTER_INFO | Adapter list လက်ခံမယ့် buffer။ အရွယ်အစား မေးတုန်းက `NULL` ပေးလို့ရတယ် |
| pOutBufLen | <span class="sal sal-inout">[in, out]</span> | PULONG | ဝင်တုန်းက buffer အရွယ် (byte)၊ ပြန်တုန်းက လိုတဲ့/သုံးတဲ့ အရွယ် |

## Values

**[IP_ADAPTER_INFO field တွေနဲ့ Type (MIB_IF_TYPE) တန်ဖိုးတွေ Values →](/gwapi/api/getadaptersinfo/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| **Adapter** | Network ချိတ်တဲ့ ပစ္စည်း — Ethernet card၊ Wi-Fi၊ VPN virtual adapter စသဖြင့် |
| **MAC address** | Adapter တစ်ခုချင်းစီရဲ့ ကိုယ်ပိုင် လိပ်စာ (ဥပမာ AA-BB-CC-DD-EE-FF) |
| **Gateway** | ကိုယ့် network ကနေ အပြင်ထွက်တဲ့ တံခါး — ပုံမှန်အားဖြင့် router ရဲ့ IP |
| **Linked list** | တစ်ခုချင်းစီက နောက်တစ်ခုကို pointer နဲ့ ညွှန်းထားတဲ့ စာရင်း |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |

## Return value

အောင်မြင်ရင် `ERROR_SUCCESS` (0)။ Buffer မလောက်ရင် `ERROR_BUFFER_OVERFLOW` (111) နဲ့ `*pOutBufLen` မှာ လိုတဲ့ byte အရွယ် ပြန်တယ် — အဲဒါက error အစစ် မဟုတ်ဘူး၊ အရွယ်မေးတဲ့ နည်းပဲ။

## Example

```c
#include <winsock2.h>
#include <iphlpapi.h>
#include <stdio.h>
#include <stdlib.h>
#pragma comment(lib, "iphlpapi.lib")

ULONG size = 0;
GetAdaptersInfo(NULL, &size);          /* ask the size */
IP_ADAPTER_INFO *list = (IP_ADAPTER_INFO*)malloc(size);
if (GetAdaptersInfo(list, &size) == ERROR_SUCCESS) {
    for (IP_ADAPTER_INFO *a = list; a; a = a->Next)
        printf("%s  %s  gw %s\n", a->Description,
               a->IpAddressList.IpAddress.String,
               a->GatewayList.IpAddress.String);
}
free(list);
```

## Malicious usage

**Attacker view** — **Technique — System Network Configuration Discovery (MITRE ATT&CK T1016)။** Malware က စက်ရဲ့ IP/MAC/gateway ကို စုပြီး စက်ကို မှတ်မိဖို့ (fingerprint)၊ VM/sandbox ဟုတ်/မဟုတ် စစ်ဖို့၊ network အတွင်း ဘယ်မှာလဲ သိဖို့ သုံးတယ်။

**Defender view** — သီးသန့် event log မရှိဘူး။ Discovery API တွေ အစုလိုက် ခေါ်နေရင် EDR မှာ သတိထားပါ။

Defense — Discovery အဆင့်ကို EDR behavior rule နဲ့ စောင့်ကြည့်ပါ။
