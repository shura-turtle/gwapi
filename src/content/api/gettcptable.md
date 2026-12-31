---
name: GetTcpTable
dll: iphlpapi.dll
header: iphlpapi.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  IPv4 TCP connection အားလုံးရဲ့ စာရင်း — local/remote IP နဲ့ port၊
  အခြေအနေ — ကို table အဖြစ် ပေးတာ။ netstat က ပြတဲ့ အချက်တွေ။ PID မပါဘူး —
  PID လိုရင် GetExtendedTcpTable သုံး။
why_use: >-
  ဘယ် port တွေ ဖွင့်ထားလဲ၊ ဘယ်စက်တွေနဲ့ ချိတ်ထားလဲ စစ်တဲ့ tool တွေမှာ
  သုံးတယ်။
related: [GetExtendedTcpTable, GetUdpTable, GetIfTable]
pitfalls:
  - "IPv4 ပဲ ရတယ်။ IPv6 လိုရင် GetExtendedTcpTable ကို AF_INET6 နဲ့ ခေါ်။"
  - "Port တွေက network byte order နဲ့ DWORD ရဲ့ အောက် 2 byte မှာ ပါတယ် — ntohs((WORD)dwLocalPort) နဲ့ ပြောင်းရတယ်။"
  - "Buffer မလောက်ရင် ERROR_INSUFFICIENT_BUFFER (122) နဲ့ လိုတဲ့ အရွယ် ပြန်တယ်။"
  - "PID မပါလို့ ဘယ် process လဲ မသိနိုင်ဘူး။"
keywords: [TCP connection စာရင်း, netstat, ဖွင့်ထားတဲ့ port]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD GetTcpTable(
  PMIB_TCPTABLE pTcpTable,
  PDWORD        pdwSize,
  BOOL          bOrder
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| pTcpTable | <span class="sal sal-out">[out]</span> | PMIB_TCPTABLE | Table လက်ခံမယ့် buffer။ အရွယ်မေးတုန်း `NULL` ရတယ် |
| pdwSize | <span class="sal sal-inout">[in, out]</span> | PDWORD | ဝင်တုန်း buffer အရွယ် (byte)၊ ပြန်တုန်း လိုတဲ့/သုံးတဲ့ အရွယ် |
| bOrder | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` ဆို local IP/port အစဉ်လိုက် စီပေးတယ် |

## Values

**[dwState (MIB_TCP_STATE_*) တန်ဖိုးအကုန် နဲ့ MIB_TCPROW field တွေ Values →](/gwapi/api/gettcptable/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| **TCP** | ယုံကြည်စိတ်ချရတဲ့ connection — web၊ email စသဖြင့် အများစု သုံးတယ် |
| **Port** | စက်တစ်လုံးထဲက program တွေကို ခွဲတဲ့ နံပါတ် (ဥပမာ 443 = HTTPS) |
| **Network byte order** | Network မှာ သုံးတဲ့ byte အစဉ် (big-endian) — ကိုယ့် CPU အစဉ်နဲ့ မတူနိုင်လို့ ntohs/ntohl နဲ့ ပြောင်းရတယ် |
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
GetTcpTable(NULL, &size, TRUE);
MIB_TCPTABLE *table = (MIB_TCPTABLE*)malloc(size);
if (GetTcpTable(table, &size, TRUE) == ERROR_SUCCESS) {
    for (DWORD i = 0; i < table->dwNumEntries; i++) {
        MIB_TCPROW *r = &table->table[i];
        printf("state %lu local port %u\n", r->dwState,
               ntohs((WORD)r->dwLocalPort));
    }
}
free(table);
```

## Malicious usage

**Attacker view** — **Technique — Network Connections Discovery (MITRE ATT&CK T1049)။** Malware က ဖွင့်ထားတဲ့ port နဲ့ ချိတ်ထားတဲ့ စက်တွေကို စစ်ပြီး security tool ရှိမရှိ၊ C2 connection ပေါ်နေလား ကြည့်တယ် — netstat ကို program ထဲက ခေါ်တဲ့ သဘောပဲ။

**Defender view** — သီးသန့် event log မရှိဘူး။ Discovery အဆင့်အဖြစ် EDR မှာ ကြည့်ပါ။

Defense — မလိုတဲ့ listening port တွေ ပိတ်ထားပြီး discovery chain ကို စောင့်ကြည့်ပါ။
