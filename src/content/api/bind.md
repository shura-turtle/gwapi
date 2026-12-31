---
name: bind
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Socket ကို ကိုယ့် IP address + port တစ်ခုနဲ့ ချည်တာ။ Server ဘက်က လုပ်ရတယ် — “ဒီ port မှာ ငါနားထောင်မယ်” လို့ ကြေညာတာ။
why_use: >-
  Server program ဆိုရင် bind မလုပ်ဘဲ listen လုပ်လို့မရဘူး။ Client ဘက်က ပုံမှန် bind မလိုဘူး။
related: [socket, listen, accept]
pitfalls:
  - "Port ကို htons() နဲ့ network byte order ပြောင်းဖို့ မမေ့နဲ့။ မပြောင်းရင် တခြား port မှာ နားထောင်နေမယ်။"
  - "Port သုံးပြီးသားဆိုရင် WSAEADDRINUSE (10048) ကျတယ်။ SO_REUSEADDR ထည့်ထားရင် restart မြန်တယ်။"
keywords: [bind, port ချည်, server, sockaddr_in, htons]
last_updated: "2026-12-30"
---

## Prototype

```c
int bind(
  SOCKET         s,
  const sockaddr *name,
  int            namelen
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| s | <span class="sal sal-in">[in]</span> | SOCKET | socket() ကရတဲ့ socket |
| name | <span class="sal sal-in">[in]</span> | sockaddr* | IP + port ပါတဲ့ address။ IPv4 ဆို `sockaddr_in` ကို cast လုပ်ပေး |
| namelen | <span class="sal sal-in">[in]</span> | int | Address struct အရွယ်အစား၊ `sizeof(sockaddr_in)` |

## Values

**[INVALID_*, SOCKET_*, AF_*, INADDR_* Values →](/gwapi/api/bind/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `SOCKET` | Network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle နဲ့ ဆင်ပေမဲ့ handle မဟုတ် — ပိတ်ရင် closesocket သုံးရတယ် |
| `sockaddr` | Network လိပ်စာ struct — IP + port စုထားတာ |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| **Struct** | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ ဥပမာ PROCESS_INFORMATION ထဲမှာ handle နဲ့ PID ပါတယ်။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |
| **Socket** | network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle မဟုတ်၊ closesocket နဲ့ ပိတ်ရတယ် |

## Return value

အောင်မြင်ရင် `0`၊ ကျရင် `SOCKET_ERROR` (-1) + `WSAGetLastError()`။

## Example

```c
sockaddr_in addr = {};
addr.sin_family = AF_INET;
addr.sin_addr.s_addr = INADDR_ANY;      /* IP အားလုံးမှာ နားထောင် */
addr.sin_port = htons(8080);            /* port 8080 */
if (bind(s, (sockaddr*)&addr, sizeof(addr)) == SOCKET_ERROR) {
    printf("bind fail: %d\n", WSAGetLastError());
}
```

