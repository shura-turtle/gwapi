---
name: SOCKADDR_IN
header: ws2def.h (winsock2.h)
summary: >-
  IPv4 address + port ကို socket API တွေကို ပေးဖို့ struct။
related: [bind, connect, accept, htons, inet_pton]
last_updated: "2026-12-31"
---

bind/connect က SOCKADDR* ယူလို့ SOCKADDR_IN ကို cast လုပ်ပေးရတယ်။ Port/IP ကို network byte order ပြောင်းရတယ် (htons/inet_pton)။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct sockaddr_in {
  ADDRESS_FAMILY sin_family;  // AF_INET
  USHORT         sin_port;    // network byte order
  IN_ADDR        sin_addr;    // IPv4 address
  CHAR           sin_zero[8]; // padding, must be 0
} SOCKADDR_IN;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `sin_family` | ADDRESS_FAMILY | `AF_INET` (IPv4) |
| `sin_port` | USHORT | Port — `htons(port)` နဲ့ network order ပြောင်းရတယ် |
| `sin_addr` | IN_ADDR | IPv4 address — inet_pton ဒါမှမဟုတ် INADDR_ANY (0.0.0.0) |
| `sin_zero` | CHAR[8] | Padding — 0 ဖြည့်ထားရတယ် |

## Pitfalls (သတိထားစရာ)

- htons မေ့ရင် port လွဲတယ် (ဥပမာ 80 က 20480 ဖြစ်သွား) — အဖြစ်အများဆုံး socket အမှား။
- Struct ကို အရင် 0 ဖြည့် (sin_zero အတွက်)။
- IPv6 ဆိုရင် SOCKADDR_IN6 သုံးရတယ်။
