---
name: WSAEventSelect
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Socket မှာ အဖြစ်အပျက်တစ်ခုခု ဖြစ်ရင် event object ကို အချက်ပြခိုင်းတာ။ Data ရောက်လာတာ၊ connection လာတာတွေကို မရပ်ဘဲ စောင့်လို့ရတယ်။
why_use: >-
  Socket အများကြီးကို thread တစ်ခုတည်းနဲ့ စောင့်ကြည့်ချင်ရင် သုံးတယ်။ `WSAWaitForMultipleEvents` နဲ့ တွဲစောင့်ပြီး ဘယ် socket မှာ ဘာဖြစ်လဲ စစ်ရတယ်။
related: [socket, accept, connect, recv, WSAGetLastError]
pitfalls:
  - "ဒါကို ခေါ်လိုက်ရင် socket က အလိုအလျောက် nonblocking ဖြစ်သွားတယ် — send/recv မှာ WSAEWOULDBLOCK ပြန်တာ ပုံမှန်ပဲ။"
  - "Event အချက်ပြလာရင် WSAEnumNetworkEvents() နဲ့ ဘာဖြစ်လဲ စစ်ပြီး ရှင်းရမယ် — မရှင်းရင် event က အချက်ပြနေတုန်းပဲ ဖြစ်နေမယ်။"
  - "lNetworkEvents ကို 0 ပေးပြီး hEventObject ကို NULL ပေးရင် စောင့်ကြည့်တာ ရပ်သွားတယ်။"
keywords: [wsaeventselect, fd_read, fd_accept, event, nonblocking, async]
last_updated: "2026-12-30"
---

## Prototype

```c
int WSAAPI WSAEventSelect(
  SOCKET   s,
  WSAEVENT hEventObject,
  long     lNetworkEvents
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| s | <span class="sal sal-in">[in]</span> | SOCKET | စောင့်ကြည့်မယ့် socket |
| hEventObject | <span class="sal sal-in">[in]</span> | WSAEVENT | အဖြစ်အပျက် ဖြစ်ရင် အချက်ပြမယ့် event (`WSACreateEvent()` နဲ့ ဆောက်) |
| lNetworkEvents | <span class="sal sal-in">[in]</span> | long | စောင့်ကြည့်မယ့် အဖြစ်အပျက်တွေ။ `FD_READ` (data ရောက်ပြီ)၊ `FD_WRITE` (ပို့လို့ရပြီ)၊ `FD_ACCEPT` (connection လာပြီ)၊ `FD_CONNECT` (ချိတ်ပြီးပြီ)၊ `FD_CLOSE` (တစ်ဖက်က ပိတ်သွားပြီ) ကို `\|` နဲ့ တွဲပေး |

## Values

**[lNetworkEvents (FD_*) Values →](/gwapi/api/wsaeventselect/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `SOCKET` | Network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle နဲ့ ဆင်ပေမဲ့ handle မဟုတ် — ပိတ်ရင် closesocket သုံးရတယ် |
| `WSAEVENT` | Winsock event ရဲ့ handle — WSACreateEvent ကရတာ၊ WSACloseEvent နဲ့ ပိတ်ရတယ် |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| **Socket** | network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle မဟုတ်၊ closesocket နဲ့ ပိတ်ရတယ် |

## Return value

အောင်မြင်ရင် `0`၊ ကျရင် `SOCKET_ERROR`။ အကြောင်းရင်း `WSAGetLastError()` နဲ့ စစ်။ Event အချက်ပြလာရင် `WSAEnumNetworkEvents()` ခေါ်ပြီး ဘာဖြစ်လဲ စစ်၊ အဲဒါက event ကို ရှင်းပေးတယ်။

## Example

```c
WSAEVENT ev = WSACreateEvent();
if (WSAEventSelect(s, ev, FD_READ | FD_CLOSE) == SOCKET_ERROR) {
    printf("fail: %d\n", WSAGetLastError());
}
// WSAWaitForMultipleEvents နဲ့ ev ကို စောင့်၊
// အချက်ပြလာရင် WSAEnumNetworkEvents(s, ev, &events) နဲ့ စစ်
```
