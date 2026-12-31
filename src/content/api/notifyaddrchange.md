---
name: NotifyAddrChange
dll: iphlpapi.dll
header: iphlpapi.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  IP လိပ်စာ ပြောင်းသွားရင် အသိပေးဖို့ စာရင်းသွင်းတာ — adapter ချိတ်/ဖြုတ်၊
  DHCP လိပ်စာ အသစ် ရတာမျိုးမှာ event ကို signal လုပ်ပေးတယ်။ IPv4 အတွက်ပဲ။
why_use: >-
  Network ပြောင်းသွားရင် ကိုယ့် လိပ်စာ စာရင်းကို ပြန်ဖတ်ချင်တဲ့ program
  တွေ (browser၊ VPN client) က polling မလုပ်ဘဲ ဒီ event ကို စောင့်တယ်။
related: [GetAdaptersAddresses, CreateEventW, GetOverlappedResult, WaitForSingleObject]
pitfalls:
  - "Overlapped ပေးရင် ချက်ချင်း ERROR_IO_PENDING (997) ပြန်တယ် — ဒါက အောင်မြင်တာ၊ error မဟုတ်ဘူး။ Event signal ဖြစ်တဲ့အထိ စောင့်ရတယ်။"
  - "Overlapped ကို NULL ပေးရင် လိပ်စာ ပြောင်းတဲ့အထိ thread က ရပ်စောင့်နေတယ် (blocking)။"
  - "တစ်ခါ signal ဖြစ်ပြီးရင် နောက်တစ်ခါ သိချင်ရင် NotifyAddrChange ကို ထပ်ခေါ်ရတယ်။"
  - "မစောင့်တော့ရင် CancelIPChangeNotify(&overlapped) နဲ့ ပယ်ဖျက်ပါ။ ပြန်ရတဲ့ handle ကို CloseHandle မလုပ်နဲ့။"
  - "IPv4 ပဲ — IPv6 အတွက် NotifyUnicastIpAddressChange (Vista+) သုံး။"
keywords: [IP ပြောင်းရင် အသိပေး, network ပြောင်း event]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD NotifyAddrChange(
  PHANDLE      Handle,
  LPOVERLAPPED overlapped
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| Handle | <span class="sal sal-out">[out]</span> | PHANDLE | Handle ပြန်ရေးပေးမယ့်နေရာ — `GetOverlappedResult` မှာ သုံးဖို့ |
| overlapped | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | LPOVERLAPPED | Event ပါတဲ့ `OVERLAPPED` structure။ `NULL` ဆို blocking နည်း |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး.

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `ERROR_IO_PENDING` | `997` | စာရင်းသွင်းပြီးပြီ၊ ပြောင်းတဲ့အထိ စောင့်နေ — အောင်မြင်တဲ့ အဖြေ |
| `NO_ERROR` | `0` | Blocking နည်းမှာ လိပ်စာ ပြောင်းသွားပြီ |
| `ERROR_NOT_SUPPORTED` | `50` | ဒီ စနစ်မှာ မရဘူး |

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`*Handle`** — ပြန်ရတဲ့ handle ကို `GetOverlappedResult` မှာပဲ သုံးပြီး `CloseHandle` မလုပ်ရဘူး။ ပယ်ဖျက်ဖို့ `CancelIPChangeNotify` သုံး။
- **`overlapped.hEvent`** — ကိုယ်တိုင် `CreateEventW` နဲ့ ဆောက်ထားတဲ့ event handle။ လိပ်စာ ပြောင်းရင် signal ဖြစ်တယ်။ သုံးပြီးရင် `CloseHandle` နဲ့ ပိတ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — handle အမျိုးအစား မတူရင် နံပါတ်တူနေရင်တောင် error ကျတယ်။
- အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ် |
| **Overlapped** | အလုပ်ကို နောက်ကွယ်မှာ လုပ်ခိုင်းပြီး ပြီးရင် event နဲ့ အသိပေးတဲ့ နည်း — thread က မရပ်စောင့်ရဘူး |
| **Event** | Signal ဖြစ်/မဖြစ် ဆိုတဲ့ အခြေအနေ နှစ်ခုပဲ ရှိတဲ့ စောင့်စရာ ပစ္စည်း |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |

## Return value

Overlapped နည်းမှာ `ERROR_IO_PENDING` (997) ပြန်ရင် စာရင်းသွင်းပြီးပြီ — event signal ဖြစ်တဲ့အထိ စောင့်ပါ။ Blocking နည်းမှာ လိပ်စာ ပြောင်းပြီးမှ `NO_ERROR` (0) ပြန်တယ်။

## Example

```c
#include <winsock2.h>
#include <iphlpapi.h>
#include <stdio.h>
#pragma comment(lib, "iphlpapi.lib")

HANDLE handle = NULL;
OVERLAPPED ov = {0};
ov.hEvent = CreateEventW(NULL, FALSE, FALSE, NULL);
DWORD rc = NotifyAddrChange(&handle, &ov);
if (rc == ERROR_IO_PENDING) {
    WaitForSingleObject(ov.hEvent, INFINITE);
    printf("an IP address changed\n");
    /* call NotifyAddrChange again for the next change */
}
CloseHandle(ov.hEvent);
```

## Malicious usage

**Attacker view** — Malware က network ပြောင်းတဲ့ အချိန် (VPN ချိတ်တာ၊ ကုမ္ပဏီ network ထဲ ဝင်တာ) ကို စောင့်ပြီး အဲဒီအချိန်မှ C2 ချိတ်တာ/လှုပ်ရှားတာမျိုး trigger အဖြစ် သုံးနိုင်တယ်။ ကိုယ်တိုင်က ပုံမှန် program တွေလည်း အများကြီး သုံးတဲ့ API ပဲ။

**Defender view** — သီးသန့် event log မရှိဘူး။

Defense — Network ပြောင်းပြီးနောက် ထူးဆန်းတဲ့ connection တွေ ထွက်လာလား စောင့်ကြည့်ပါ။
