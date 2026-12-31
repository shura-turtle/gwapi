---
name: GetExtendedTcpTable
dll: iphlpapi.dll
header: iphlpapi.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  TCP connection စာရင်းကို ပိုင်ရှင် process ရဲ့ PID အပါအဝင် ပေးတာ။ IPv4
  ရော IPv6 ရော ရပြီး listening ပဲ/connection ပဲ/အကုန် ဆိုပြီး
  ရွေးလို့ရတယ်။ netstat -ano က ဒါကို သုံးတာ။
why_use: >-
  “ဒီ port ကို ဘယ် program က ဖွင့်ထားတာလဲ” ဆိုတဲ့ မေးခွန်းကို ဖြေဖို့ အဓိက
  API ပဲ။
related: [GetTcpTable, GetUdpTable, EnumProcesses]
pitfalls:
  - "TableClass နဲ့ ulAf ပေါင်းစပ်မှုအလိုက် row structure ပြောင်းတယ် — AF_INET + TCP_TABLE_OWNER_PID_ALL ဆို MIB_TCPROW_OWNER_PID၊ AF_INET6 ဆို MIB_TCP6ROW_OWNER_PID။ မှားဖတ်ရင် data အကုန် လွဲတယ်။"
  - "Port တွေက network byte order — ntohs((WORD)dwLocalPort) နဲ့ ပြောင်းရတယ်။"
  - "Buffer မလောက်ရင် ERROR_INSUFFICIENT_BUFFER (122) နဲ့ လိုတဲ့ အရွယ် ပြန်တယ်။ Connection တွေ ပြောင်းနေလို့ loop နဲ့ ခေါ်ပါ။"
  - "Reserved ကို 0 ပေးရတယ်။"
keywords: [port ပိုင်ရှင် PID, netstat -ano, TCP_TABLE_OWNER_PID_ALL]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD GetExtendedTcpTable(
  PVOID           pTcpTable,
  PDWORD          pdwSize,
  BOOL            bOrder,
  ULONG           ulAf,
  TCP_TABLE_CLASS TableClass,
  ULONG           Reserved
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| pTcpTable | <span class="sal sal-out">[out]</span> | PVOID | Table လက်ခံမယ့် buffer။ အရွယ်မေးတုန်း `NULL` ရတယ် |
| pdwSize | <span class="sal sal-inout">[in, out]</span> | PDWORD | ဝင်တုန်း buffer အရွယ် (byte)၊ ပြန်တုန်း လိုတဲ့/သုံးတဲ့ အရွယ် |
| bOrder | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` ဆို local IP/port အစဉ်လိုက် စီပေးတယ် |
| ulAf | <span class="sal sal-in">[in]</span> | ULONG | `AF_INET` (2) = IPv4၊ `AF_INET6` (23) = IPv6 |
| TableClass | <span class="sal sal-in">[in]</span> | TCP_TABLE_CLASS | ဘယ် table အမျိုးအစား လိုချင်လဲ — Values မှာ အကုန်ရှိတယ် |
| Reserved | <span class="sal sal-reserved">[reserved]</span> | ULONG | အမြဲ `0` ပေး |

## Values

**[TableClass (TCP_TABLE_CLASS) တန်ဖိုးအကုန်၊ dwState နဲ့ row field တွေ Values →](/gwapi/api/getextendedtcptable/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| **TCP** | ယုံကြည်စိတ်ချရတဲ့ connection — web၊ email စသဖြင့် အများစု သုံးတယ် |
| **Listening** | Server program က connection အဝင် စောင့်နေတဲ့ အခြေအနေ |
| **PID** | Process ID၊ run နေတဲ့ program တစ်ခုချင်းစီရဲ့ နံပါတ်။ Task Manager မှာ မြင်ရတယ် |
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
GetExtendedTcpTable(NULL, &size, TRUE, AF_INET,
                    TCP_TABLE_OWNER_PID_ALL, 0);
MIB_TCPTABLE_OWNER_PID *table =
    (MIB_TCPTABLE_OWNER_PID*)malloc(size);
if (GetExtendedTcpTable(table, &size, TRUE, AF_INET,
        TCP_TABLE_OWNER_PID_ALL, 0) == ERROR_SUCCESS) {
    for (DWORD i = 0; i < table->dwNumEntries; i++) {
        MIB_TCPROW_OWNER_PID *r = &table->table[i];
        printf("port %u pid %lu state %lu\n",
               ntohs((WORD)r->dwLocalPort),
               r->dwOwningPid, r->dwState);
    }
}
free(table);
```

## Malicious usage

**Attacker view** — **Technique — Network Connections Discovery (T1049)။** PID ပါလို့ malware က ဘယ် process က ဘယ် port ဖွင့်ထားလဲ၊ security tool က ဘယ် server နဲ့ ချိတ်နေလဲ အတိအကျ သိနိုင်တယ်။ Defender ကလည်း backdoor listening port ကို ဒီနည်းနဲ့ ရှာတယ်။

**Defender view** — သီးသန့် event log မရှိဘူး။ Sysmon Event ID 3 (NetworkConnect) နဲ့ တွဲကြည့်ပါ။

Defense — Listening port တွေကို ပုံမှန် စစ်ပြီး မသိတဲ့ PID/port ကို စုံစမ်းပါ။
