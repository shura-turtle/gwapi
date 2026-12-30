---
name: WSACreateEvent
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Winsock အတွက် event အသစ်တစ်ခု ဆောက်တာ။ Socket မှာ data ရောက်လာတာ၊ connection လာတာစတဲ့ အဖြစ်အပျက်ကို စောင့်ဖို့ အချက်ပြခေါင်းလောင်းလိုပဲ သုံးတယ်။
why_use: >-
  WSAEventSelect နဲ့ socket ကို event နဲ့ တွဲပြီး၊ thread ကို မပိတ်ထားဘဲ အဖြစ်အပျက် ဖြစ်လာမှ နိုးလာအောင် စောင့်ချင်ရင် သုံးတယ်။
related: [WSAWaitForMultipleEvents, CreateEventW]
pitfalls:
  - "Manual-reset event ဖြစ်တယ် — signal ဖြစ်ပြီးရင် ကိုယ်တိုင် WSAResetEvent() နဲ့ ပြန်ချမှ ရတယ်၊ အလိုအလျောက် မကျဘူး။"
  - "ပိတ်ရင် CloseHandle မသုံးနဲ့၊ WSACloseEvent() သုံး။"
  - "ကျရင် INVALID_HANDLE_VALUE မဟုတ်ဘူး၊ WSA_INVALID_EVENT ပြန်တယ်။"
keywords: [wsa event, event ဆောက်, wsaeventselect]
last_updated: "2026-12-30"
---

## Prototype

```c
WSAEVENT WSACreateEvent(void);
```

## Parameter များ

Parameter မရှိဘူး။ ဆောက်လိုက်တဲ့ event က manual-reset ဖြစ်ပြီး အစမှာ signal မဖြစ်သေးဘူး (nonsignaled)။

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### Event အခြေအနေ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `WSA_INVALID_EVENT` | `NULL` | ကျရင် ပြန်တဲ့ တန်ဖိုး |
| `TRUE (signaled)` | `0x1` | SetEvent လုပ်ထားတယ် / စောင့်တာ ပြီးပြီ |
| `FALSE (nonsignaled)` | `0x0` | Reset လုပ်ထားတယ် / မပြီးသေးဘူး |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `WSAEVENT` | Winsock event ရဲ့ လက်မှတ်နံပါတ် — WSACreateEvent ကရတာ၊ WSACloseEvent နဲ့ ပိတ်ရတယ် |

## Return value

အောင်မြင်ရင် `WSAEVENT`၊ ကျရင် `WSA_INVALID_EVENT`။ အကြောင်းရင်း `WSAGetLastError()` နဲ့ စစ်။ သုံးပြီးရင် `WSACloseEvent()` နဲ့ ပိတ်။

## Example

```c
WSAEVENT ev = WSACreateEvent();
if (ev == WSA_INVALID_EVENT) {
    printf("fail: %d\n", WSAGetLastError());
    return 1;
}
/* WSAEventSelect(s, ev, FD_READ) နဲ့ တွဲသုံး */
WSACloseEvent(ev);
```
