---
name: setsockopt
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Socket တစ်ခုရဲ့ အပြုအမူကို ချိန်ညှိတာ။ Address ပြန်သုံးခွင့်၊ Nagle ပိတ်တာ စတဲ့ option တွေကို ဒီကနေ သတ်မှတ်တယ်။
why_use: >-
  Server ကို restart လုပ်ရင် "address already in use" မဖြစ်အောင် `SO_REUSEADDR` ဖွင့်ဖို့၊ game/chat လို အမြန်လိုရင် `TCP_NODELAY` နဲ့ Nagle algorithm ပိတ်ဖို့ သုံးတယ်။
related: [getsockopt, socket, bind]
pitfalls:
  - "optval က တန်ဖိုး တိုက်ရိုက်မဟုတ်ဘူး — တန်ဖိုးရှိတဲ့ variable ရဲ့ address (pointer) ပေးရတယ်။ optlen က အဲဒီ variable အရွယ်အစား။"
  - "SO_REUSEADDR က bind မလုပ်ခင် သတ်မှတ်မှ အဓိပ္ပာယ်ရှိတယ်။ bind ပြီးမှ ဖွင့်ရင် နောက်ကျသွားပြီ။"
  - "TCP_NODELAY က level SOL_SOCKET မဟုတ်ဘူး၊ IPPROTO_TCP နဲ့ တွဲသုံးရတယ်။"
keywords: [setsockopt, so_reuseaddr, tcp_nodelay, nagle, socket option]
last_updated: "2026-12-30"
---

## Prototype

```c
int setsockopt(
  SOCKET     s,
  int        level,
  int        optname,
  const char *optval,
  int        optlen
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| s | <span class="sal sal-in">[in]</span> | SOCKET | ချိန်ညှိမယ့် socket |
| level | <span class="sal sal-in">[in]</span> | int | Option က ဘယ်အလွှာကလဲ။ Socket အဆင့်ဆို `SOL_SOCKET`၊ TCP အဆင့်ဆို `IPPROTO_TCP` |
| optname | <span class="sal sal-in">[in]</span> | int | Option နာမည်။ ဥပမာ `SO_REUSEADDR`၊ `TCP_NODELAY` (winsock2.h မှာပဲ ပါတယ်) |
| optval | <span class="sal sal-in">[in]</span> | const char* | သတ်မှတ်မယ့် တန်ဖိုးကို ညွှန်တဲ့ pointer။ အဖွင့်/အပိတ် option တွေမှာ `BOOL` ဒါမှမဟုတ် `int` |
| optlen | <span class="sal sal-in">[in]</span> | int | optval ညွှန်ထားတဲ့ တန်ဖိုးရဲ့ byte အရွယ်အစား။ ဥပမာ `sizeof(int)` |

## Values

**[level, optname (SO_*), optname (TCP_*), optname (IP_*) Values →](/gwapi/api/setsockopt/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `SOCKET` | Network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle နဲ့ ဆင်ပေမဲ့ handle မဟုတ် — ပိတ်ရင် closesocket သုံးရတယ် |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Pointer** | memory ထဲက နေရာလိပ်စာ။ Data ကိုယ်တိုင်မဟုတ်၊ data ရှိတဲ့နေရာ။ အိမ်လိပ်စာစာရွက်လိုပဲ — စာရွက်က အိမ်မဟုတ်ဘူး |
| **Socket** | network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle မဟုတ်၊ closesocket နဲ့ ပိတ်ရတယ် |

## Return value

အောင်မြင်ရင် `0`၊ ကျရင် `SOCKET_ERROR`။ အကြောင်းရင်း `WSAGetLastError()` နဲ့ စစ် — level/optname တွဲမှားရင် `WSAENOPROTOOPT` လာတတ်တယ်။

## Example

```c
int yes = 1;
setsockopt(s, SOL_SOCKET, SO_REUSEADDR, (char*)&yes, sizeof(yes));

// Nagle ပိတ် — data သေးသေးလေးတွေ မစောင့်ဘဲ ချက်ချင်းပို့
setsockopt(s, IPPROTO_TCP, TCP_NODELAY, (char*)&yes, sizeof(yes));
```
