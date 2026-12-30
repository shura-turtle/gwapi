---
name: closesocket
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Socket ကို ပိတ်တာ။ File handle ပိတ်တဲ့ CloseHandle နဲ့ မတူဘူး — socket အတွက် ဒါကိုပဲ သုံးရတယ်။
why_use: >-
  သုံးပြီးသား socket တိုင်း ပိတ်ရတယ်။ မပိတ်ရင် handle leak ဖြစ်ပြီး port ကျန်နေတတ်တယ်။
related: [socket, WSACleanup, accept]
pitfalls:
  - "CloseHandle(s) လို့ မရေးနဲ့ — socket က HANDLE မဟုတ်ဘူး။"
  - "ပိတ်ပြီးသား socket ကို ထပ်ပိတ်ရင် WSAENOTSOCK ကျတယ်။"
keywords: [closesocket, socket ပိတ်]
last_updated: "2026-12-30"
---

## Prototype

```c
int closesocket(
  SOCKET s
);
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
| `SOCKET` | Network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle နဲ့ ဆင်ပေမဲ့ handle မဟုတ် — ပိတ်ရင် closesocket သုံးရတယ် |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| **Socket** | network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle မဟုတ်၊ closesocket နဲ့ ပိတ်ရတယ် |

## Return value

အောင်မြင်ရင် `0`၊ ကျရင် `SOCKET_ERROR` + `WSAGetLastError()`။

## Example

```c
closesocket(c);   /* client socket ပိတ် */
closesocket(s);   /* listen socket ပိတ် */
WSACleanup();
```

