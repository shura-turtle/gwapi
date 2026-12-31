---
name: WSAGetLastError
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  နောက်ဆုံး Winsock function ဘာကြောင့်ကျလဲ ဆိုတဲ့ error code ကို ပြန်ပေးတာ။ Network code မှာ error စစ်ရင် ဒါကိုပဲ သုံးရတယ်။
why_use: >-
  `socket`/`connect`/`send` စတာတွေ ကျတိုင်း အကြောင်းရင်း သိဖို့ သုံးတယ်။ `WSAEWOULDBLOCK` လို code တွေက ကျတာ မဟုတ်ဘဲ အခြေအနေ ပြတာလည်း ရှိတယ်။
related: [WSASetLastError, socket, connect, send, recv]
pitfalls:
  - "ကျတဲ့ function ပြီးပြီးချင်း ချက်ချင်းခေါ် — ကြားမှာ တခြား Winsock function ခေါ်မိရင် error code ပြောင်းသွားနိုင်တယ်။"
  - "Winsock error ကို GetLastError() နဲ့ မစစ်နဲ့ — ဒါနဲ့ စစ်။ Code တွေက WSA နဲ့ စတယ် (ဥပမာ WSAECONNREFUSED)။"
  - "Error code က thread တစ်ခုချင်းစီအတွက် သီးသန့်ပဲ — တခြား thread ရဲ့ error ကို ဒီကနေ မမြင်ရဘူး။"
keywords: [wsagetlasterror, error code, winsock error, wsaewouldblock]
last_updated: "2026-12-30"
---

## Prototype

```c
int WSAAPI WSAGetLastError(void);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| (မရှိ) | <span class="sal sal-in">[in]</span> | void | Parameter မလိုဘူး |

## Values

**[WSA error code အကုန် Values →](/gwapi/api/wsagetlasterror/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| `sockaddr` | Network လိပ်စာ struct — IP + port စုထားတာ |
| **Struct** | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ ဥပမာ PROCESS_INFORMATION ထဲမှာ handle နဲ့ PID ပါတယ်။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |

## Return value

ဒီ thread မှာ နောက်ဆုံး ကျခဲ့တဲ့ Winsock error code။ ဥပမာ `WSAECONNREFUSED` (တစ်ဖက်က ငြင်းတယ်)၊ `WSAETIMEDOUT` (အချိန်ကုန်သွားတယ်)၊ `WSAEWOULDBLOCK` (nonblocking မှာ အဆင်မသင့်သေးဘူး)။

## Example

```c
if (connect(s, (struct sockaddr*)&addr, sizeof(addr)) == SOCKET_ERROR) {
    int err = WSAGetLastError();  // ချက်ချင်းယူ
    printf("connect fail: %d\n", err);
}
```
