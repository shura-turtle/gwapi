---
name: htons
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  16-bit နံပါတ်တစ်ခုကို ကိုယ့်စက်ရဲ့ byte အစီအစဉ်ကနေ network byte အစီအစဉ် (big-endian) ပြောင်းတာ။ အဓိက port နံပါတ်အတွက် သုံးတယ်။
why_use: >-
  sockaddr_in ထဲ port ထည့်တိုင်း htons() ခံရတယ်။ စက်တိုင်း byte အစီအစဉ် မတူနိုင်လို့ network မှာ စံတစ်ခုတည်း သတ်မှတ်ထားတာ။
related: [htonl, ntohs, bind, connect]
pitfalls:
  - "Port အတွက်ပဲ htons — IP address အတွက် မဟုတ်ဘူး၊ အဲ့ဒါ htonl / inet_pton သုံး။"
  - "နှစ်ခါ ခေါ်မိရင် မူလတန်ဖိုး ပြန်ဖြစ်သွားတယ် — တစ်ခါပဲ ခေါ်။"
keywords: [htons, port, byte order, big endian]
last_updated: "2026-12-30"
---

## Prototype

```c
u_short htons(
  u_short hostshort
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hostshort | <span class="sal sal-in">[in]</span> | u_short | ပြောင်းမယ့် 16-bit တန်ဖိုး၊ ပုံမှန် port နံပါတ် |



## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `u_short` | 16-bit အပေါင်းကိန်း — port နံပါတ်တွေမှာ သုံးတယ် |

## Return value

Network byte အစီအစဉ်နဲ့ တန်ဖိုး ပြန်တယ်။ Error ဆိုတာ မရှိဘူး — ဘာထည့်ထည့် ပြောင်းပေးတယ်။

## Example

```c
sockaddr_in addr = {};
addr.sin_family = AF_INET;
addr.sin_port = htons(8080);   /* port ကို network အစီအစဉ် ပြောင်း */
```
