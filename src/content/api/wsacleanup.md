---
name: WSACleanup
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  WSAStartup နဲ့ ဖွင့်ထားတဲ့ Winsock ကို ပြန်ပိတ်တာ။ Program ပြီးခါနီး ခေါ်ရတယ်။
why_use: >-
  WSAStartup တစ်ခါခေါ်ရင် WSACleanup တစ်ခါ ပြန်ခေါ်ရတယ်။ မပိတ်ရင် socket တွေ ကျန်နေတတ်ပြီး resource leak ဖြစ်တယ်။
related: [WSAStartup, closesocket]
pitfalls:
  - "Socket တွေ အကုန် closesocket လုပ်ပြီးမှ WSACleanup ခေါ်။ အရင်ခေါ်ရင် ကျန်တဲ့ socket တွေ အတင်းပိတ်ခံရတယ်။"
keywords: [winsock ပိတ်, cleanup]
last_updated: "2026-12-30"
---

## Prototype

```c
int WSACleanup(void);
```

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `0` | `0x0` | အောင်မြင်တယ် |
| `SOCKET_ERROR` | `-1` | ကျတယ် — WSAGetLastError() စစ် |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| **Socket** | network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle မဟုတ်၊ closesocket နဲ့ ပိတ်ရတယ် |

## Return value

အောင်မြင်ရင် `0`။ ကျရင် `SOCKET_ERROR` (-1) နဲ့ အကြောင်းရင်းကို `WSAGetLastError()` နဲ့ စစ်ရတယ်။

## Example

```c
closesocket(s);   /* socket အရင်ပိတ် */
WSACleanup();     /* ပြီးမှ Winsock ပိတ် */
```

