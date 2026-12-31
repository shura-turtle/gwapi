---
name: getpeername
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  ကိုယ်နဲ့ ချိတ်ထားတဲ့ တစ်ဖက်လူရဲ့ IP နဲ့ port ကို သိချင်ရင် ဒါနဲ့ မေးတာ။ Server က accept လုပ်ပြီးသား client က ဘယ်သူလဲ သိဖို့ပေါ့။
why_use: >-
  Log မှာ "ဘယ် IP က ချိတ်လာတာလဲ" မှတ်ဖို့၊ ဒါမှမဟုတ် တစ်ဖက်ကို ပြန်စစ်ဖို့ သုံးတယ်။
related: [getsockname, accept, connect]
pitfalls:
  - "namelen က in/out — မခေါ်ခင် sizeof(addr) ထည့်ထားရတယ်။ မထည့်ရင် ကျတယ်။"
  - "မချိတ်ရသေးတဲ့ socket မှာ ခေါ်ရင် WSAENOTCONN ပြန်တယ်။ listen socket မှာ မသုံးနဲ့၊ accept ရတဲ့ socket မှာသုံး။"
keywords: [getpeername, client ip, တစ်ဖက် address]
last_updated: "2026-12-30"
---

## Prototype

```c
int getpeername(
  SOCKET   s,
  sockaddr *name,
  int      *namelen
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| s | <span class="sal sal-in">[in]</span> | SOCKET | ချိတ်ထားတဲ့ socket |
| name | <span class="sal sal-out">[out]</span> | sockaddr* | တစ်ဖက် address လက်ခံမယ့် buffer။ လက်တွေ့မှာ `sockaddr_in` ပေးပြီး cast လုပ်တယ် |
| namelen | <span class="sal sal-inout">[in, out]</span> | int* | ဝင်တဲ့အခါ buffer အရွယ်အစား၊ ထွက်တဲ့အခါ တကယ်ဖြည့်လိုက်တဲ့ အရွယ်အစား |

## Values

**[INVALID_*, SOCKET_*, AF_*, INADDR_* Values →](/gwapi/api/getpeername/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `SOCKET` | Network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle နဲ့ ဆင်ပေမဲ့ handle မဟုတ် — ပိတ်ရင် closesocket သုံးရတယ် |
| `sockaddr` | Network လိပ်စာ struct — IP + port စုထားတာ |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |
| **Struct** | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ ဥပမာ PROCESS_INFORMATION ထဲမှာ handle နဲ့ PID ပါတယ်။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |
| **Socket** | network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle မဟုတ်၊ closesocket နဲ့ ပိတ်ရတယ် |

## Return value

အောင်မြင်ရင် `0`၊ ကျရင် `SOCKET_ERROR`။ `WSAGetLastError()` နဲ့ စစ်။

## Example

```c
struct sockaddr_in peer;
int len = sizeof(peer);
getpeername(s, (struct sockaddr*)&peer, &len);

char ip[INET_ADDRSTRLEN];
inet_ntop(AF_INET, &peer.sin_addr, ip, sizeof(ip));
printf("peer: %s:%d\n", ip, ntohs(peer.sin_port));
```
