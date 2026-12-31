---
name: inet_ntop
dll: ws2_32.dll
header: ws2tcpip.h
category: network
status: documented
min_windows: Windows Vista+
summary: >-
  Binary IP address ကို လူဖတ်လို့ရတဲ့ စာသား (ဥပမာ "192.168.1.1") ပြန်ပြောင်းတာ။ inet_pton ရဲ့ ပြောင်းပြန်ပဲ။
why_use: >-
  accept() က ရတဲ့ တစ်ဖက် client ရဲ့ IP ကို log ထုတ်ချင်၊ ပြချင်ရင် သုံးတယ်။ IPv4/IPv6 နှစ်ခုလုံး ရတယ်။
related: [inet_pton, accept, getaddrinfo]
pitfalls:
  - "Buffer အရွယ်အစား လုံလောက်အောင် ပေး — IPv4 ဆို INET_ADDRSTRLEN၊ IPv6 ဆို INET6_ADDRSTRLEN သုံး။ သေးရင် NULL ပြန်တယ်။"
  - "Return pointer က ကိုယ့် buffer ကိုပဲ ညွှန်တာ — free() လုပ်စရာ မလိုဘူး။"
keywords: [ip စာသား, inet_ntop, ipv6, log]
last_updated: "2026-12-30"
---

## Prototype

```c
PCSTR inet_ntop(
  INT    Family,
  PCVOID pAddr,
  PSTR   pStringBuf,
  size_t StringBufSize
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| Family | <span class="sal sal-in">[in]</span> | INT | IPv4 ဆို `AF_INET`၊ IPv6 ဆို `AF_INET6` |
| pAddr | <span class="sal sal-in">[in]</span> | PCVOID | ပြောင်းမယ့် binary address — `in_addr` ဒါမှမဟုတ် `in6_addr` |
| pStringBuf | <span class="sal sal-out">[out]</span> | PSTR | စာသား ထည့်ပေးမယ့် buffer |
| StringBufSize | <span class="sal sal-in">[in]</span> | size_t | Buffer အရွယ်အစား (byte) |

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
| **Pointer** | memory ထဲက နေရာလိပ်စာ။ Data ကိုယ်တိုင်မဟုတ်၊ data ရှိတဲ့နေရာ။ အိမ်လိပ်စာစာရွက်လိုပဲ — စာရွက်က အိမ်မဟုတ်ဘူး |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် `pStringBuf` ကိုပဲ pointer ပြန်တယ်။ ကျရင် `NULL` ပြန်ပြီး `WSAGetLastError()` စစ်ရတယ်။

## Example

```c
char text[INET_ADDRSTRLEN];
if (inet_ntop(AF_INET, &peer.sin_addr, text, sizeof(text))) {
    printf("client: %s\n", text);
} else {
    printf("fail: %d\n", WSAGetLastError());
}
```
