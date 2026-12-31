---
name: IcmpCreateFile
dll: iphlpapi.dll
header: icmpapi.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Ping ပို့ဖို့ ICMP handle တစ်ခု ဖွင့်ပေးတာ။ ဒီ handle နဲ့ IcmpSendEcho
  ကို ခေါ်ပြီး echo request ပို့တယ်။ IPv6 အတွက် Icmp6CreateFile ရှိတယ်။
why_use: >-
  Raw socket မဖွင့်ဘဲ (admin မလိုဘဲ) ping ပို့ချင်ရင် ဒီနည်းပဲ — ပုံမှန်
  user အနေနဲ့ သုံးလို့ရတယ်။
related: [IcmpSendEcho, GetAdaptersAddresses]
pitfalls:
  - "သုံးပြီးရင် IcmpCloseHandle နဲ့ ပိတ်ရတယ် — CloseHandle မဟုတ်ဘူး။"
  - "ကျရင် INVALID_HANDLE_VALUE ပြန်တယ်၊ NULL မဟုတ်ဘူး သတိထား။"
  - "IPv4 အတွက်ပဲ။ IPv6 ping ဆို Icmp6CreateFile + Icmp6SendEcho2 သုံး။"
keywords: [ping handle, ICMP ဖွင့်]
last_updated: "2026-12-31"
---

## Prototype

```c
HANDLE IcmpCreateFile();
```

## Parameters

Parameter မရှိဘူး။

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး.

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `INVALID_HANDLE_VALUE` | `(HANDLE)-1` | ကျရင် ပြန်တဲ့ တန်ဖိုး |
| `IcmpCloseHandle` | `—` | ပိတ်တဲ့ API |

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **ပြန်ရတဲ့ handle** — ICMP handle အမျိုးအစား။ ရတဲ့နေရာ: ဒီ API ကိုယ်တိုင်။ `IcmpSendEcho` မှာ သုံးပြီး `IcmpCloseHandle` နဲ့ ပိတ်ရတယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — handle အမျိုးအစား မတူရင် နံပါတ်တူနေရင်တောင် error ကျတယ်။
- အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ် |
| **ICMP** | Ping လို network စစ်ဆေးတဲ့ message တွေ ပို့တဲ့ protocol — data ပို့တဲ့ TCP/UDP နဲ့ မတူဘူး |
| **Echo request** | Ping ရဲ့ “ရှိလား” လို့ မေးတဲ့ packet။ တစ်ဖက်က echo reply ပြန်တယ် |

## Return value

အောင်မြင်ရင် ICMP handle ရတယ်။ ကျရင် `INVALID_HANDLE_VALUE` + `GetLastError()`။

## Example

```c
#include <winsock2.h>
#include <iphlpapi.h>
#include <icmpapi.h>
#pragma comment(lib, "iphlpapi.lib")

HANDLE icmp = IcmpCreateFile();
if (icmp == INVALID_HANDLE_VALUE) return 1;
/* ... IcmpSendEcho(icmp, ...) ... */
IcmpCloseHandle(icmp);
```

## Malicious usage

**Attacker view** — Ping sweep (network အတွင်း စက်တွေ ရှာတာ) ရဲ့ စတင်အဆင့် — IcmpSendEcho နဲ့ တွဲပြီး ကြည့်ပါ။ Admin မလိုဘဲ ping ရတာမို့ ပုံမှန် tool တွေလည်း အများကြီး သုံးတယ်။

**Defender view** — API ကိုယ်တိုင်ထက် ထွက်သွားတဲ့ ICMP traffic ပုံစံကို ကြည့်ပါ။

Defense — Firewall မှာ မလိုတဲ့ ICMP ကို ကန့်သတ်ထားပါ။
