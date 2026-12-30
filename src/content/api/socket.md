---
name: socket
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Socket အသစ်တစ်ခု ဆောက်တာ။ Socket ဆိုတာ network ဆက်သွယ်ဖို့ လက်မှတ်လိုဟာ — file handle လိုပဲ၊ ဒါရမှ connect/send/recv လုပ်လို့ရတယ်။
why_use: >-
  TCP client/server, UDP program အားလုံး ဒီကနေစတယ်။ ဘယ် protocol သုံးမလဲ ဆိုတာ ဒီမှာ ရွေးရတယ်။
related: [WSAStartup, connect, bind, closesocket]
pitfalls:
  - "Return ကို NULL နဲ့ မစစ်နဲ့။ ကျရင် INVALID_SOCKET ပြန်တယ်။"
  - "SOCKET က HANDLE မဟုတ်ဘူး — CloseHandle မသုံးနဲ့၊ closesocket သုံး။"
keywords: [socket ဆောက်, tcp, udp, af_inet]
last_updated: "2026-12-30"
---

## Prototype

```c
SOCKET socket(
  int af,
  int type,
  int protocol
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| af | int | Address family။ IPv4 ဆို `AF_INET`၊ IPv6 ဆို `AF_INET6` |
| type | int | TCP ဆို `SOCK_STREAM`၊ UDP ဆို `SOCK_DGRAM` |
| protocol | int | ပုံမှန် `IPPROTO_TCP` / `IPPROTO_UDP`၊ ဒါမှမဟုတ် `0` (type ကနေ မှန်းပေးတယ်) |

## တန်ဖိုးများ

**[af (AF_*), type (SOCK_*), protocol (IPPROTO_*) တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/socket/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| `SOCKET` | Network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle နဲ့ ဆင်ပေမဲ့ handle မဟုတ် — ပိတ်ရင် closesocket သုံးရတယ် |
| **Socket** | network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle မဟုတ်၊ closesocket နဲ့ ပိတ်ရတယ် |

## Return value

အောင်မြင်ရင် `SOCKET`၊ ကျရင် `INVALID_SOCKET`။ အကြောင်းရင်း `WSAGetLastError()` နဲ့ စစ် — Winsock error တွေက `GetLastError()` မဟုတ်ဘူး။

## Example

```c
SOCKET s = socket(AF_INET, SOCK_STREAM, IPPROTO_TCP);
if (s == INVALID_SOCKET) {
    printf("fail: %d\n", WSAGetLastError());
    return 1;
}
```

