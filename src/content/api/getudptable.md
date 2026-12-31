---
name: GetUdpTable
dll: iphlpapi.dll
header: iphlpapi.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  IPv4 UDP endpoint အားလုံးရဲ့ စာရင်း — local IP နဲ့ port — ကို table
  အဖြစ် ပေးတာ။ UDP က connection မရှိလို့ remote လိပ်စာ မပါဘူး။ PID လိုရင်
  GetExtendedUdpTable သုံး။
why_use: >-
  DNS (53)၊ DHCP (67/68) လို UDP service တွေ ဘယ် port မှာ စောင့်နေလဲ
  စစ်ဖို့ သုံးတယ်။
related: [GetTcpTable, GetExtendedTcpTable]
pitfalls:
  - "IPv4 ပဲ ရတယ်။ IPv6/PID လိုရင် GetExtendedUdpTable သုံး။"
  - "Port က network byte order — ntohs((WORD)dwLocalPort) နဲ့ ပြောင်းရတယ်။"
  - "Buffer မလောက်ရင် ERROR_INSUFFICIENT_BUFFER (122) နဲ့ လိုတဲ့ အရွယ် ပြန်တယ်။"
keywords: [UDP port စာရင်း, UDP endpoint]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD GetUdpTable(
  PMIB_UDPTABLE pUdpTable,
  PDWORD        pdwSize,
  BOOL          bOrder
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| pUdpTable | <span class="sal sal-out">[out]</span> | PMIB_UDPTABLE | Table လက်ခံမယ့် buffer။ အရွယ်မေးတုန်း `NULL` ရတယ် |
| pdwSize | <span class="sal sal-inout">[in, out]</span> | PDWORD | ဝင်တုန်း buffer အရွယ် (byte)၊ ပြန်တုန်း လိုတဲ့/သုံးတဲ့ အရွယ် |
| bOrder | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` ဆို local IP/port အစဉ်လိုက် စီပေးတယ် |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး.

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `dwNumEntries` | `DWORD` | Table ထိပ်မှာ — endpoint အရေအတွက် |
| `dwLocalAddr` | `DWORD` | Local IPv4 လိပ်စာ |
| `dwLocalPort` | `DWORD` | Local port — ntohs နဲ့ ပြောင်း |
| `ERROR_INSUFFICIENT_BUFFER` | `122` | Buffer မလောက်ဘူး — pdwSize မှာ လိုတဲ့ အရွယ် |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| **UDP** | Connection မဆောက်ဘဲ packet ပစ်ပို့တဲ့ နည်း — DNS၊ video call၊ game တွေမှာ သုံးတယ်။ မြန်ပေမယ့် ရောက်မရောက် အာမ မခံဘူး |
| **Endpoint** | IP + port တွဲ — program တစ်ခု network မှာ စောင့်နေတဲ့ နေရာ |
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

DWORD size = 0;
GetUdpTable(NULL, &size, TRUE);
MIB_UDPTABLE *table = (MIB_UDPTABLE*)malloc(size);
if (GetUdpTable(table, &size, TRUE) == ERROR_SUCCESS) {
    for (DWORD i = 0; i < table->dwNumEntries; i++)
        printf("udp port %u\n",
               ntohs((WORD)table->table[i].dwLocalPort));
}
free(table);
```

## Malicious usage

**Attacker view** — Network Connections Discovery (T1049) ရဲ့ UDP ဘက် — ဖွင့်ထားတဲ့ UDP port တွေကနေ DNS/DHCP/VPN service တွေ ရှိမရှိ ခန့်မှန်းလို့ရတယ်။

**Defender view** — သီးသန့် event log မရှိဘူး။

Defense — မလိုတဲ့ UDP service တွေ ပိတ်ထားပါ။
