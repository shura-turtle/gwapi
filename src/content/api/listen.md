---
name: listen
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Bind လုပ်ထားတဲ့ socket ကို “ဝင်လာတဲ့ connection တွေ လက်ခံမယ်” ဆိုတဲ့ အခြေအနေကို ပြောင်းတာ။ Server ရဲ့ တံခါးဖွင့်တာ။
why_use: >-
  Listen မလုပ်ရင် client က connect လုပ်လို့မရဘူး။ Listen ပြီးမှ accept နဲ့ တစ်ယောက်ချင်း လက်ခံရတယ်။
related: [bind, accept]
pitfalls:
  - "Listen က connection ကို လက်မခံသေးဘူး — queue ထဲ စုထားရုံပဲ။ လက်ခံတာက accept။"
keywords: [listen, နားထောင်, server, backlog]
last_updated: "2026-12-30"
---

## Prototype

```c
int listen(
  SOCKET s,
  int    backlog
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| s | <span class="sal sal-in">[in]</span> | SOCKET | Bind လုပ်ပြီးသား socket |
| backlog | <span class="sal sal-in">[in]</span> | int | Accept မလုပ်ရသေးဘဲ queue ထဲ စောင့်နေနိုင်တဲ့ connection အရေအတွက်။ ပုံမှန် `SOMAXCONN` |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### backlog တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `SOMAXCONN` | `0x7FFFFFFF` | စောင့်နေတဲ့ connection အများဆုံး (system က သတ်မှတ်ပေး) |
| `SOMAXCONN_HINT(n)` | `-(n)` | Backlog ကို n လို့ အကြံပေး (အနုတ်ကိန်း ပေးရတယ်) |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `SOCKET` | Network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle နဲ့ ဆင်ပေမဲ့ handle မဟုတ် — ပိတ်ရင် closesocket သုံးရတယ် |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| **Socket** | network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle မဟုတ်၊ closesocket နဲ့ ပိတ်ရတယ် |

## Return value

အောင်မြင်ရင် `0`၊ ကျရင် `SOCKET_ERROR` + `WSAGetLastError()`။

## Example

```c
if (listen(s, SOMAXCONN) == SOCKET_ERROR) {
    printf("listen fail: %d\n", WSAGetLastError());
}
/* အခု accept() ခေါ်လို့ရပြီ */
```

