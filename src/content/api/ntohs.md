---
name: ntohs
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  16-bit နံပါတ်တစ်ခုကို network byte အစီအစဉ် (big-endian) ကနေ ကိုယ့်စက်ရဲ့ အစီအစဉ် ပြန်ပြောင်းတာ။ htons ရဲ့ ပြောင်းပြန်ပဲ။
why_use: >-
  accept() က ရတဲ့ တစ်ဖက် client ရဲ့ port ကို ဖတ်ချင်၊ ပြချင်၊ နှိုင်းယှဉ်ချင်ရင် ntohs() ခံပြီးမှ သုံးရတယ်။
related: [htons, htonl, accept]
pitfalls:
  - "မပြောင်းဘဲ port ကို တန်းပြရင် နံပါတ် လွဲနေတတ်တယ် — ပြခါနီး ntohs() ခံ။"
  - "32-bit တန်ဖိုးအတွက်ဆို ntohs မဟုတ်ဘူး၊ ntohl သုံးရတယ်။"
keywords: [ntohs, port ဖတ်, byte order]
last_updated: "2026-12-30"
---

## Prototype

```c
u_short ntohs(
  u_short netshort
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| netshort | <span class="sal sal-in">[in]</span> | u_short | Network အစီအစဉ်နဲ့ ရှိနေတဲ့ 16-bit တန်ဖိုး၊ ပုံမှန် port နံပါတ် |



## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `u_short` | 16-bit အပေါင်းကိန်း — port နံပါတ်တွေမှာ သုံးတယ် |

## Return value

ကိုယ့်စက်ရဲ့ byte အစီအစဉ်နဲ့ တန်ဖိုး ပြန်တယ်။ Error ဆိုတာ မရှိဘူး — ဘာထည့်ထည့် ပြောင်းပေးတယ်။

## Example

```c
/* peer က accept() က ရတဲ့ sockaddr_in */
printf("client port: %u\n", ntohs(peer.sin_port));
```
