---
name: getsockname
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  ကိုယ့် socket ရဲ့ IP နဲ့ port ကို ပြန်မေးတာ။ getpeername က တစ်ဖက်လူ၊ ဒါက ကိုယ့်ဘက်။
why_use: >-
  Port `0` နဲ့ bind လုပ်ရင် Windows က လွတ်တဲ့ port တစ်ခုခု ရွေးပေးတယ် — ဘယ် port ရသွားလဲ သိချင်ရင် ဒါနဲ့ မေးရတယ်။ Connect ပြီးရင် ကိုယ် ဘယ် local address ကနေ ထွက်သွားလဲလည်း သိနိုင်တယ်။
related: [getpeername, bind, connect]
pitfalls:
  - "namelen က in/out — မခေါ်ခင် sizeof(addr) ထည့်ထားရတယ်။"
  - "bind မလုပ်ရသေးရင် address က 0.0.0.0:0 ပဲ ပြန်လာမယ် — အဓိပ္ပာယ် မရှိဘူး။"
keywords: [getsockname, local address, ကိုယ့် port]
last_updated: "2026-12-30"
---

## Prototype

```c
int getsockname(
  SOCKET   s,
  sockaddr *name,
  int      *namelen
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| s | <span class="sal sal-in">[in]</span> | SOCKET | မေးမယ့် socket |
| name | <span class="sal sal-out">[out]</span> | sockaddr* | ကိုယ့် address လက်ခံမယ့် buffer။ လက်တွေ့မှာ `sockaddr_in` ပေးပြီး cast လုပ်တယ် |
| namelen | <span class="sal sal-inout">[in, out]</span> | int* | ဝင်တဲ့အခါ buffer အရွယ်အစား၊ ထွက်တဲ့အခါ တကယ်ဖြည့်လိုက်တဲ့ အရွယ်အစား |

## Values

**[INVALID_*, SOCKET_*, AF_*, INADDR_* Values →](/gwapi/api/getsockname/values/)**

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
struct sockaddr_in me;
int len = sizeof(me);
getsockname(s, (struct sockaddr*)&me, &len);

char ip[INET_ADDRSTRLEN];
inet_ntop(AF_INET, &me.sin_addr, ip, sizeof(ip));
printf("me: %s:%d\n", ip, ntohs(me.sin_port));
```
