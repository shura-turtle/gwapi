---
name: ntohl
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Network ကနေ ရတဲ့ 32-bit ဂဏန်းကို ကိုယ့် computer ဖတ်လို့ရတဲ့ အစဉ်အတိုင်း ပြန်လှည့်ပေးတာ။ IP address လို တန်ဖိုးတွေကို screen ပေါ် ပြချင်ရင် ဒါလိုတယ်။
why_use: >-
  Network ပေါ်က byte အစဉ်နဲ့ Windows computer ရဲ့ byte အစဉ် မတူဘူး။ `sockaddr_in` ထဲက IP address ကို ဂဏန်းအနေနဲ့ သုံးချင်ရင် အရင် ဒါနဲ့ ပြောင်းရတယ်။
related: [htonl, ntohs, htons, getsockname, getpeername]
pitfalls:
  - "32-bit အတွက်ပဲ။ Port လို 16-bit ဆို ntohs သုံး၊ မှားသုံးရင် တန်ဖိုး ပျက်တယ်။"
  - "IP ကို စာသားအနေနဲ့ ပြချင်ရင် ဒါနဲ့ ဂဏန်းပြောင်းနေစရာ မလိုဘူး — inet_ntop က တိုက်ရိုက် ပြောင်းပေးတယ်။"
keywords: [ntohl, byte order, network to host, ip address, endian]
last_updated: "2026-12-30"
---

## Prototype

```c
u_long ntohl(
  u_long netlong
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| netlong | <span class="sal sal-in">[in]</span> | u_long | Network byte order နဲ့ ရှိနေတဲ့ 32-bit တန်ဖိုး။ ဥပမာ `sin_addr.s_addr` |



## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `u_long` | 32-bit အပေါင်းကိန်း — IP address မှာ သုံးတယ် |

## Return value

Host byte order ပြောင်းပြီးသား 32-bit တန်ဖိုး။ ကျတယ်ဆိုတာ မရှိဘူး — ရိုးရိုး byte လှည့်ပေးတာပဲ၊ `WSAGetLastError()` စစ်စရာ မလိုဘူး။

## Example

```c
// addr က sockaddr_in တစ်ခုလို့ ယူဆ
u_long ip = ntohl(addr.sin_addr.s_addr);
printf("IP as number: %lu\n", ip);
```
