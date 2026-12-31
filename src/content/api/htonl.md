---
name: htonl
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  32-bit နံပါတ်တစ်ခုကို ကိုယ့်စက်ရဲ့ byte အစီအစဉ်ကနေ network byte အစီအစဉ် (big-endian) ပြောင်းတာ။ htons ရဲ့ 32-bit ပုံစံပဲ။
why_use: >-
  IPv4 address ကို နံပါတ်အနေနဲ့ ထည့်ချင်ရင် (ဥပမာ INADDR_ANY)၊ ဒါမှမဟုတ် ကိုယ်ပိုင် protocol ထဲ 32-bit တန်ဖိုး ပို့ချင်ရင် သုံးတယ်။
related: [htons, inet_pton, bind]
pitfalls:
  - "IP စာသား (\"192.168.1.1\") ကို htonl တိုက်ရိုက် မရဘူး — inet_pton() သုံး။"
  - "Port အတွက် htonl မသုံးနဲ့၊ အဲ့ဒါ 16-bit မို့ htons သုံးရတယ်။"
keywords: [htonl, byte order, big endian, inaddr_any]
last_updated: "2026-12-30"
---

## Prototype

```c
u_long htonl(
  u_long hostlong
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hostlong | <span class="sal sal-in">[in]</span> | u_long | ပြောင်းမယ့် 32-bit တန်ဖိုး၊ ဥပမာ IPv4 address နံပါတ် |



## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `u_long` | 32-bit အပေါင်းကိန်း — IP address မှာ သုံးတယ် |

## Return value

Network byte အစီအစဉ်နဲ့ တန်ဖိုး ပြန်တယ်။ Error ဆိုတာ မရှိဘူး — ဘာထည့်ထည့် ပြောင်းပေးတယ်။

## Example

```c
sockaddr_in addr = {};
addr.sin_family = AF_INET;
addr.sin_port = htons(8080);
addr.sin_addr.s_addr = htonl(INADDR_ANY);  /* interface အားလုံးမှာ နားထောင် */
```
