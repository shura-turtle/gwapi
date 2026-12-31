---
name: ADDRINFOW
header: ws2tcpip.h
summary: >-
  Hostname ကို resolve လုပ်ပြီး ရလာတဲ့ address စာရင်း node — GetAddrInfoW က ပြန်ပေးတယ်။
related: [GetAddrInfoW, FreeAddrInfoW, connect, bind]
last_updated: "2026-12-31"
---

Linked list ဖြစ်တယ် — ai_next နဲ့ လျှောက်ပြီး connect လုပ်လို့ ရတဲ့ address ကို စမ်းရတယ်။ သုံးပြီးရင် FreeAddrInfoW နဲ့ လွှတ်ရမယ်။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct addrinfoW {
  int              ai_flags;
  int              ai_family;    // AF_INET / AF_INET6
  int              ai_socktype;  // SOCK_STREAM / SOCK_DGRAM
  int              ai_protocol;
  size_t           ai_addrlen;
  PWSTR            ai_canonname;
  struct sockaddr *ai_addr;
  struct addrinfoW *ai_next;
} ADDRINFOW;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `ai_family` | int | AF_INET (IPv4) / AF_INET6 (IPv6) |
| `ai_socktype / ai_protocol` | int | SOCK_STREAM + IPPROTO_TCP စသည် |
| `ai_addr / ai_addrlen` | sockaddr* / size_t | Connect/bind ကို တိုက်ရိုက်ပေးလို့ရတဲ့ address |
| `ai_next` | ADDRINFOW* | နောက် node — NULL ဆိုရင် ဆုံးပြီ |

## Pitfalls (သတိထားစရာ)

- Hints အနေနဲ့ ပေးတဲ့အခါ ai_family/ai_socktype ပဲ ဖြည့်ပြီး ကျန်တာ zero ထားတယ်။
- AI_PASSIVE flag နဲ့ bind အတွက် local address တောင်းလို့ ရတယ်။
