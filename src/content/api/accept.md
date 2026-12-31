---
name: accept
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  ဝင်လာတဲ့ client connection တစ်ခုကို လက်ခံတာ။ လက်ခံပြီးရင် အဲဒီ client နဲ့ သီးသန့်ပြောဖို့ socket အသစ်တစ်ခု ပြန်ရတယ်။
why_use: >-
  Server က client တစ်ယောက်ချင်းစီကို socket အသစ်နဲ့ ကိုင်တွယ်တယ်။ မူလ listen socket က နောက်တစ်ယောက် စောင့်ဖို့ ဆက်သုံးတယ်။
related: [listen, recv, send, closesocket]
pitfalls:
  - "Accept ပြန်ပေးတဲ့ socket ကို ပိတ်ဖို့ မမေ့နဲ့။ Listen socket နဲ့ မရောနဲ့ — နှစ်ခုက သီးခြား။"
  - "Default က blocking — client မလာမချင်း ဒီနေရာမှာ ရပ်စောင့်နေမယ်။"
keywords: [accept, client လက်ခံ, server]
last_updated: "2026-12-30"
---

## Prototype

```c
SOCKET accept(
  SOCKET   s,
  sockaddr *addr,
  int      *addrlen
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| s | <span class="sal sal-in">[in]</span> | SOCKET | Listen လုပ်ထားတဲ့ socket |
| addr | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | sockaddr* | Client ရဲ့ IP/port ပြန်ထည့်ပေးမယ့်နေရာ။ မလိုရင် `NULL` |
| addrlen | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | int* | addr အရွယ်အစား။ NULL ပေးရင် ဒါလည်း NULL |

## Values

**[INVALID_*, SOCKET_*, AF_*, INADDR_* Values →](/gwapi/api/accept/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `SOCKET` | Network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle နဲ့ ဆင်ပေမဲ့ handle မဟုတ် — ပိတ်ရင် closesocket သုံးရတယ် |
| `sockaddr` | Network လိပ်စာ struct — IP + port စုထားတာ |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| **Socket** | network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle မဟုတ်၊ closesocket နဲ့ ပိတ်ရတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် client အတွက် socket အသစ်၊ ကျရင် `INVALID_SOCKET` + `WSAGetLastError()`။

## Example

```c
sockaddr_in client = {};
int len = sizeof(client);
SOCKET c = accept(s, (sockaddr*)&client, &len);
if (c == INVALID_SOCKET) {
    printf("accept fail: %d\n", WSAGetLastError());
}
/* c နဲ့ recv/send လုပ်၊ ပြီးရင် closesocket(c) */
```

