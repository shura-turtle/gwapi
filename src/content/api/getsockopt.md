---
name: getsockopt
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Socket မှာ သတ်မှတ်ထားတဲ့ option တန်ဖိုးကို ပြန်ဖတ်တာ။ setsockopt နဲ့ ဖွင့်ထားတာ တကယ်ဝင်ရဲ့လား စစ်ချင်ရင် ဒါသုံး။
why_use: >-
  လက်ရှိ setting ကို သိချင်ရင်၊ ဒါမှမဟုတ် non-blocking connect ပြီးသွားရင် `SO_ERROR` နဲ့ connect အောင်မြင်မမြင် စစ်ချင်ရင် သုံးတယ်။
related: [setsockopt, socket, connect]
pitfalls:
  - "optlen က ဝင်လည်းဝင်၊ ထွက်လည်းထွက် (in/out)။ မခေါ်ခင် buffer အရွယ်အစား ထည့်ထားရတယ်၊ ပြန်လာရင် တကယ်ရေးလိုက်တဲ့ အရွယ်အစား ဖြစ်သွားတယ်။"
  - "optlen ကို 0 ထားပြီး ခေါ်ရင် ဘာမှမရဘူး။ sizeof နဲ့ အရင်ဖြည့်ထား။"
keywords: [getsockopt, so_error, socket option ဖတ်]
last_updated: "2026-12-30"
---

## Prototype

```c
int getsockopt(
  SOCKET s,
  int    level,
  int    optname,
  char   *optval,
  int    *optlen
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| s | <span class="sal sal-in">[in]</span> | SOCKET | ဖတ်မယ့် socket |
| level | <span class="sal sal-in">[in]</span> | int | `SOL_SOCKET` ဒါမှမဟုတ် `IPPROTO_TCP` စတဲ့ အလွှာ |
| optname | <span class="sal sal-in">[in]</span> | int | ဖတ်မယ့် option။ ဥပမာ `SO_REUSEADDR`၊ `SO_ERROR` |
| optval | <span class="sal sal-out">[out]</span> | char* | တန်ဖိုး လက်ခံမယ့် buffer ရဲ့ address |
| optlen | <span class="sal sal-inout">[in, out]</span> | int* | ဝင်တဲ့အခါ buffer အရွယ်အစား၊ ထွက်တဲ့အခါ တကယ်ရတဲ့ တန်ဖိုးရဲ့ အရွယ်အစား |

## Values

**[level, optname (SO_*), optname (TCP_*), optname (IP_*) Values →](/gwapi/api/getsockopt/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `SOCKET` | Network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle နဲ့ ဆင်ပေမဲ့ handle မဟုတ် — ပိတ်ရင် closesocket သုံးရတယ် |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |
| **Socket** | network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle မဟုတ်၊ closesocket နဲ့ ပိတ်ရတယ် |

## Return value

အောင်မြင်ရင် `0`၊ ကျရင် `SOCKET_ERROR`။ `WSAGetLastError()` နဲ့ စစ်။ သတိထား — `SO_ERROR` ဖတ်တာက pending error ကို ရှင်းပစ်လိုက်တယ်၊ တစ်ခါပဲ ဖတ်လို့ရတယ်။

## Example

```c
int err = 0;
int len = sizeof(err);
getsockopt(s, SOL_SOCKET, SO_ERROR, (char*)&err, &len);
if (err == 0) { /* connect အောင်မြင်တယ် */ }
```
