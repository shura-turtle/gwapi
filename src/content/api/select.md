---
name: select
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Socket အများကြီးကို တစ်ပြိုင်နက် စောင့်ကြည့်တာ။ ဘယ် socket မှာ data ရောက်လာပြီ၊ ဘယ်ဟာ ပို့လို့ရပြီလဲ ဆိုတာ တစ်ခုချင်း block မဖြစ်ဘဲ သိနိုင်တယ်။
why_use: >-
  Thread အများကြီး မခွဲဘဲ client အများကြီးကို server တစ်ခုတည်းက ကိုင်တွယ်ချင်ရင် သုံးတယ်။ recv မှာ ပိတ်မိနေမယ့်အစား အဆင်သင့်ဖြစ်တဲ့ socket ကိုပဲ ဖတ်တယ်။
related: [WSAPoll, recv, accept]
pitfalls:
  - "Return လာရင် fd_set တွေ ပြင်ပြီးသား ဖြစ်သွားတယ် — အဆင်သင့်ဖြစ်တာတွေပဲ ကျန်တယ်။ Loop တိုင်းမှာ FD_ZERO/FD_SET နဲ့ အသစ်ပြန်ဆောက်ရတယ်။"
  - "nfds က Windows မှာ လျစ်လျူရှုထားတယ် (Linux မှာတော့ အရေးကြီးတယ်)။ 0 ထားလည်းရတယ်။"
  - "fd_set တစ်ခုမှာ socket 64 ခုအထိပဲ ဆန့်တယ် (FD_SETSIZE)။ ပိုများရင် WSAPoll သုံး။"
keywords: [select, fd_set, fd_zero, fd_isset, multiplexing, စောင့်ကြည့်]
last_updated: "2026-12-30"
---

## Prototype

```c
int select(
  int           nfds,
  fd_set        *readfds,
  fd_set        *writefds,
  fd_set        *exceptfds,
  const timeval *timeout
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| nfds | <span class="sal sal-in">[in]</span> | int | Windows မှာ အသုံးမဝင်ဘူး၊ `0` ထားလို့ရတယ် |
| readfds | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | fd_set* | Data ဖတ်လို့ရပြီလား စောင့်မယ့် socket များ။ မလိုရင် `NULL` |
| writefds | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | fd_set* | ပို့လို့ရပြီလား စောင့်မယ့် socket များ။ မလိုရင် `NULL` |
| exceptfds | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | fd_set* | Error ဖြစ်လား စောင့်မယ့် socket များ။ မလိုရင် `NULL` |
| timeout | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | const timeval* | အကြာဆုံး ဘယ်လောက်စောင့်မလဲ။ `NULL` ဆို အမြဲစောင့်တယ်၊ 0 ဆို ချက်ချင်းပြန်တယ် |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `FD_SETSIZE` | `0x40 (64)` | fd_set တစ်ခုမှာ ထည့်နိုင်တဲ့ socket အများဆုံး |
| `SOCKET_ERROR` | `-1` | ကျရင် ပြန်တဲ့ တန်ဖိုး |
| `0` | `0x0` | Timeout — ဘယ် socket မှ အဆင်သင့် မဖြစ် |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| **Struct** | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ ဥပမာ PROCESS_INFORMATION ထဲမှာ handle နဲ့ PID ပါတယ်။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |
| **Socket** | network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle မဟုတ်၊ closesocket နဲ့ ပိတ်ရတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အဆင်သင့်ဖြစ်တဲ့ socket အရေအတွက်။ `0` = timeout ပြည့်သွားတယ်၊ ဘာမှမဖြစ်ဘူး။ `SOCKET_ERROR` = ကျတယ်၊ `WSAGetLastError()` စစ်။ ဘယ်ဟာ အဆင်သင့်လဲ `FD_ISSET` နဲ့ တစ်ခုချင်း စစ်ရတယ်။

## Example

```c
fd_set rfds;
FD_ZERO(&rfds);
FD_SET(s, &rfds);

struct timeval tv = {5, 0};  // 5 စက္ကန့် စောင့်
int r = select(0, &rfds, NULL, NULL, &tv);
if (r > 0 && FD_ISSET(s, &rfds)) {
    // data ရောက်လာပြီ — recv လုပ်လို့ရပြီ
}
```
