---
name: inet_pton
dll: ws2_32.dll
header: ws2tcpip.h
category: network
status: documented
min_windows: Windows Vista+
summary: >-
  IP address စာသား (ဥပမာ "192.168.1.1") ကို socket သုံးတဲ့ binary ပုံစံ ပြောင်းတာ။ IPv4/IPv6 နှစ်ခုလုံး ရတယ်။
why_use: >-
  User ရိုက်ထည့်တဲ့ IP စာသားကို sockaddr_in / sockaddr_in6 ထဲ ထည့်ချင်ရင် သုံးတယ်။ အဟောင်း inet_addr() အစား ဒါကိုပဲ သုံးသင့်တယ် — IPv6 ရပြီး စာသားမှားရင်လည်း သေချာ သိရတယ်။
related: [inet_ntop, getaddrinfo, connect]
pitfalls:
  - "Return သုံးမျိုး ရှိတယ် — 1 = အောင်မြင်၊ 0 = IP စာသား ပုံစံမှား၊ -1 = error။ 0 နဲ့ -1 ကို မရောနဲ့။"
  - "WSAGetLastError() က -1 ပြန်မှပဲ စစ်ရတယ်။ 0 ပြန်ရင် စာသားမှားတာ သက်သက်ပဲ။"
  - "ထည့်ပေးမယ့် buffer က စာသား buffer မဟုတ်ဘူး — in_addr / in6_addr အရွယ်အစား ရှိရတယ်။"
keywords: [ip ပြောင်း, inet_pton, ipv6, address စာသား]
last_updated: "2026-12-30"
---

## Prototype

```c
INT inet_pton(
  INT   Family,
  PCSTR pszAddrString,
  PVOID pAddrBuf
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| Family | <span class="sal sal-in">[in]</span> | INT | IPv4 ဆို `AF_INET`၊ IPv6 ဆို `AF_INET6` |
| pszAddrString | <span class="sal sal-in">[in]</span> | PCSTR | ပြောင်းမယ့် IP စာသား၊ ဥပမာ `"192.168.1.1"` |
| pAddrBuf | <span class="sal sal-out">[out]</span> | PVOID | Binary ရလဒ် ထည့်မယ့်နေရာ — `in_addr` ဒါမှမဟုတ် `in6_addr` |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### af — address family

| Name | Hex | Meaning |
|---|---|---|
| `AF_INET` | `0x2 (2)` | IPv4 ("192.168.0.1") |
| `AF_INET6` | `0x17 (23)` | IPv6 ("::1") |
| `INET_ADDRSTRLEN` | `0x16 (22)` | IPv4 စာသား အရှည်ဆုံး |
| `INET6_ADDRSTRLEN` | `0x41 (65)` | IPv6 စာသား အရှည်ဆုံး |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `INT` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| `PVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer) |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |

## Return value

`1` = အောင်မြင်။ `0` = စာသားက IP ပုံစံ မမှန်ဘူး။ `-1` = error ဖြစ်တယ်၊ အဲ့ဒီအခါမှ `WSAGetLastError()` စစ် (ဥပမာ family မမှန်ရင် `WSAEAFNOSUPPORT`)။

## Example

```c
sockaddr_in addr = {};
addr.sin_family = AF_INET;
addr.sin_port = htons(8080);
int r = inet_pton(AF_INET, "192.168.1.1", &addr.sin_addr);
if (r != 1) { printf("IP စာသား မှားနေတယ်\n"); return 1; }
```
