---
name: WSAWaitForMultipleEvents
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Event အများကြီးထဲက တစ်ခုခု (ဒါမှမဟုတ် အားလုံး) signal ဖြစ်လာတဲ့အထိ စောင့်တာ။ Socket အများကြီးကို thread တစ်ခုတည်းနဲ့ စောင့်ကြည့်ဖို့ သုံးတယ်။
why_use: >-
  Client အများကြီးကို thread တစ်ခုချင်း မဖွင့်ဘဲ၊ ဘယ် socket မှာ အဖြစ်အပျက် ဖြစ်လာလဲ ဆိုတာ တစ်နေရာတည်းက စောင့်ချင်ရင် သုံးတယ်။
related: [WSACreateEvent, WaitForMultipleObjects]
pitfalls:
  - "တစ်ခါစောင့်လို့ ရတာ အများဆုံး WSA_MAXIMUM_WAIT_EVENTS (64) ခုပဲ။ ဒီထက်များရင် ခွဲစောင့်ရတယ်။"
  - "Return ကို WSA_WAIT_FAILED နဲ့လည်း စစ်ရတယ် — index လို့ တန်းမယူနဲ့။"
keywords: [event စောင့်, socket အများကြီး, wait]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD WSAWaitForMultipleEvents(
  DWORD          cEvents,
  const WSAEVENT *lphEvents,
  BOOL           fWaitAll,
  DWORD          dwTimeout,
  BOOL           fAlertable
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| cEvents | <span class="sal sal-in">[in]</span> | DWORD | စောင့်မယ့် event အရေအတွက်။ အများဆုံး `WSA_MAXIMUM_WAIT_EVENTS` (64) |
| lphEvents | <span class="sal sal-in">[in]</span> | WSAEVENT* | Event တွေရဲ့ array |
| fWaitAll | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` = အားလုံး signal ဖြစ်မှ ပြန်။ `FALSE` = တစ်ခုခု ဖြစ်တာနဲ့ ပြန် |
| dwTimeout | <span class="sal sal-in">[in]</span> | DWORD | စောင့်မယ့် အချိန် (millisecond)။ `WSA_INFINITE` ဆိုရင် မဖြစ်မချင်း စောင့် |
| fAlertable | <span class="sal sal-in">[in]</span> | BOOL | ပုံမှန် `FALSE`။ `TRUE` ဆိုရင် I/O completion routine ကြောင့်လည်း နိုးလာနိုင်တယ် |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### Return value — WSA_WAIT_* အဖြေများ

| Name | Hex | Meaning |
|---|---|---|
| `WSA_WAIT_EVENT_0 + i` | `0x00000000 + i` | i နံပါတ် event signaled ဖြစ်ပြီ |
| `WSA_WAIT_IO_COMPLETION` | `0x000000C0 (192)` | I/O completion ကြောင့် နိုးလာတယ် |
| `WSA_WAIT_TIMEOUT` | `0x00000102 (258)` | အချိန်ကုန်သွားပြီ |
| `WSA_WAIT_FAILED` | `0xFFFFFFFF (-1)` | ကျတယ် — WSAGetLastError() နဲ့ စစ် |
| `WSA_INFINITE` | `0xFFFFFFFF` | မပြီးမချင်း စောင့် |
| `WSA_MAXIMUM_WAIT_EVENTS` | `0x40 (64)` | တစ်ခါတည်း စောင့်နိုင်တဲ့ event အများဆုံး |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `WSAEVENT` | Winsock event ရဲ့ handle — WSACreateEvent ကရတာ၊ WSACloseEvent နဲ့ ပိတ်ရတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |

## Return value

`fWaitAll` က `FALSE` ဆိုရင် signal ဖြစ်တဲ့ event ရဲ့ index ကို `WSA_WAIT_EVENT_0 + i` ပုံစံနဲ့ ပြန်တယ် (i က array ထဲက နေရာ)။ အချိန်ပြည့်သွားရင် `WSA_WAIT_TIMEOUT`၊ ကျရင် `WSA_WAIT_FAILED` ပြန်ပြီး `WSAGetLastError()` စစ်ရတယ်။

## Example

```c
WSAEVENT events[2] = { ev1, ev2 };
DWORD r = WSAWaitForMultipleEvents(2, events, FALSE, 5000, FALSE);
if (r == WSA_WAIT_TIMEOUT) { /* 5 စက္ကန့် ပြည့်သွားပြီ */ }
else if (r == WSA_WAIT_FAILED) { printf("fail: %d\n", WSAGetLastError()); }
else { int i = r - WSA_WAIT_EVENT_0; /* events[i] signal ဖြစ်ပြီ */ }
```
