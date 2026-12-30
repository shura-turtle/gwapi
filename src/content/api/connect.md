---
name: connect
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Client ဘက်က server ဆီ connection စချိတ်တာ။ Server ရဲ့ IP + port ကို ပေးရတယ်။
why_use: >-
  TCP client program ရဲ့ အဓိကအဆင့်။ Connect အောင်မြင်မှ send/recv လုပ်လို့ရတယ်။
related: [socket, getaddrinfo, send, recv]
pitfalls:
  - "IP ကို စာသားအတိုင်း မပေးနဲ့ — sockaddr_in ထဲ inet_pton() နဲ့ ပြောင်းထည့်၊ ဒါမှမဟုတ် getaddrinfo သုံး။"
  - "Server ပိတ်ထားရင် WSAECONNREFUSED (10061) ကျတယ်။"
keywords: [connect, ချိတ်, client, tcp]
last_updated: "2026-12-30"
---

## Prototype

```c
int connect(
  SOCKET         s,
  const sockaddr *name,
  int            namelen
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| s | SOCKET | socket() ကရတဲ့ socket |
| name | sockaddr* | Server ရဲ့ IP + port |
| namelen | int | Address struct အရွယ်အစား |

## တန်ဖိုးများ

**[INVALID_*, SOCKET_*, AF_*, INADDR_* တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/connect/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `SOCKET` | Network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle နဲ့ ဆင်ပေမဲ့ handle မဟုတ် — ပိတ်ရင် closesocket သုံးရတယ် |
| `sockaddr` | Network လိပ်စာ struct — IP + port စုထားတာ |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| **Struct** | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ ဥပမာ PROCESS_INFORMATION ထဲမှာ handle နဲ့ PID ပါတယ်။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |
| **Socket** | network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle မဟုတ်၊ closesocket နဲ့ ပိတ်ရတယ် |

## Return value

အောင်မြင်ရင် `0`၊ ကျရင် `SOCKET_ERROR` + `WSAGetLastError()`။

## Example

```c
sockaddr_in addr = {};
addr.sin_family = AF_INET;
addr.sin_port = htons(8080);
inet_pton(AF_INET, "127.0.0.1", &addr.sin_addr);
if (connect(s, (sockaddr*)&addr, sizeof(addr)) == SOCKET_ERROR) {
    printf("connect fail: %d\n", WSAGetLastError());
}
```

