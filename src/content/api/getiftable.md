---
name: GetIfTable
dll: iphlpapi.dll
header: iphlpapi.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Interface တစ်ခုချင်းစီရဲ့ အချက်နဲ့ ကိန်းဂဏန်းတွေ — အမျိုးအစား၊
  မြန်နှုန်း၊ ပို့/လက်ခံထားတဲ့ byte၊ error အရေအတွက် — ကို table အဖြစ်
  ပေးတာ။
why_use: >-
  Network မြန်နှုန်း တိုင်းတဲ့ tool တွေ (Task Manager ရဲ့ network graph
  လိုမျိုး) က ဒီ counter တွေကို ခဏခဏ ဖတ်ပြီး ကွာခြားချက်နဲ့ speed တွက်တယ်။
related: [GetAdaptersAddresses, GetAdaptersInfo, GetTcpTable]
pitfalls:
  - "Buffer မလောက်ရင် ERROR_INSUFFICIENT_BUFFER (122) နဲ့ pdwSize မှာ လိုတဲ့ အရွယ် ပြန်တယ် — အဲဒီအရွယ်နဲ့ ထပ်ခေါ်ရတယ်။ GetAdaptersInfo ရဲ့ 111 နဲ့ မတူဘူး သတိထား။"
  - "Counter တွေက စုစုပေါင်း ကိန်းတွေ — speed လိုချင်ရင် နှစ်ခါ ဖတ်ပြီး ကွာခြားချက်ကို အချိန်နဲ့ စားရတယ်။"
  - "dwSpeed က bit per second။ 64-bit counter လိုရင် GetIfTable2 (Vista+) ကို သုံးပါ — dwInOctets က 32-bit မို့ ပြည့်ပြီး ပတ်သွားနိုင်တယ်။"
keywords: [interface counter, network မြန်နှုန်း, MIB_IFROW]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD GetIfTable(
  PMIB_IFTABLE pIfTable,
  PULONG       pdwSize,
  BOOL         bOrder
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| pIfTable | <span class="sal sal-out">[out]</span> | PMIB_IFTABLE | Table လက်ခံမယ့် buffer။ အရွယ်မေးတုန်း `NULL` ရတယ် |
| pdwSize | <span class="sal sal-inout">[in, out]</span> | PULONG | ဝင်တုန်း buffer အရွယ် (byte)၊ ပြန်တုန်း လိုတဲ့/သုံးတဲ့ အရွယ် |
| bOrder | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` ဆို interface index အစဉ်လိုက် စီပေးတယ် |

## Values

**[MIB_IFROW field တွေ၊ dwType နဲ့ dwOperStatus တန်ဖိုးတွေ Values →](/gwapi/api/getiftable/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| **Interface** | Network ချိတ်တဲ့ လမ်းကြောင်းတစ်ခု — adapter တစ်ခုက interface တစ်ခု ဖြစ်တတ်တယ် |
| **Counter** | စုစုပေါင်း ကိန်း။ Speed တွက်ဖို့ နှစ်ခါ ဖတ်ပြီး နှုတ်ရတယ် |
| **MTU** | Packet တစ်ခု အကြီးဆုံး ဖြစ်နိုင်တဲ့ အရွယ် (ပုံမှန် 1500 byte) |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |

## Return value

အောင်မြင်ရင် `ERROR_SUCCESS` (0)။ Buffer မလောက်ရင် `ERROR_INSUFFICIENT_BUFFER` (122) နဲ့ လိုတဲ့ အရွယ် ပြန်တယ်။

## Example

```c
#include <winsock2.h>
#include <iphlpapi.h>
#include <stdio.h>
#include <stdlib.h>
#pragma comment(lib, "iphlpapi.lib")

ULONG size = 0;
GetIfTable(NULL, &size, TRUE);
MIB_IFTABLE *table = (MIB_IFTABLE*)malloc(size);
if (GetIfTable(table, &size, TRUE) == ERROR_SUCCESS) {
    for (DWORD i = 0; i < table->dwNumEntries; i++) {
        MIB_IFROW *r = &table->table[i];
        printf("if %lu type %lu in %lu out %lu\n",
               r->dwIndex, r->dwType, r->dwInOctets, r->dwOutOctets);
    }
}
free(table);
```

## Malicious usage

**Attacker view** — Network configuration discovery (T1016) ရဲ့ တစ်စိတ်တစ်ပိုင်း — interface အမျိုးအစားနဲ့ traffic ပမာဏကနေ စက်က ဘယ်လို network မှာ ရှိလဲ ခန့်မှန်းလို့ရတယ်။ ကိုယ်တိုင်က အန္တရာယ် နည်းတယ်။

**Defender view** — သီးသန့် event log မရှိဘူး။

Defense — Discovery API အစုလိုက် ခေါ်တာကို EDR မှာ စောင့်ကြည့်ပါ။
