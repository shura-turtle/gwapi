---
name: shutdown
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Connection ရဲ့ ပို့တဲ့ဘက်၊ လက်ခံတဲ့ဘက် တစ်ခုခုကို ယဉ်ယဉ်ကျေးကျေး ပိတ်တာ။ Socket ကိုယ်တိုင်ကိုတော့ မပိတ်သေးဘူး။
why_use: >-
  "ငါ ပို့စရာ ကုန်ပြီ" လို့ တစ်ဖက်ကို အသိပေးပြီး သူပြန်ပို့တာကို ဆက်စောင့်ချင်ရင် သုံးတယ်။ Data ပျောက်မသွားအောင် graceful ပိတ်တဲ့ နည်းလမ်းရဲ့ ပထမအဆင့်။
related: [closesocket, send, recv]
pitfalls:
  - "shutdown လုပ်ရုံနဲ့ socket မပိတ်ဘူး။ နောက်ဆုံး closesocket ခေါ်မှ တကယ်ပိတ်တယ်။"
  - "SD_SEND လုပ်ပြီးရင် အဲဒီ socket ကနေ send ထပ်လုပ်လို့ မရတော့ဘူး။"
keywords: [shutdown, graceful close, sd_send, sd_both]
last_updated: "2026-12-30"
---

## Prototype

```c
int shutdown(
  SOCKET s,
  int    how
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| s | <span class="sal sal-in">[in]</span> | SOCKET | ပိတ်မယ့် ချိတ်ထားတဲ့ socket |
| how | <span class="sal sal-in">[in]</span> | int | `SD_RECEIVE` = လက်ခံတဲ့ဘက် ပိတ်၊ `SD_SEND` = ပို့တဲ့ဘက် ပိတ်၊ `SD_BOTH` = နှစ်ဘက်လုံး ပိတ် |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### how — SD_* တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `SD_RECEIVE` | `0x0 (0)` | လက်ခံတာ ပိတ် |
| `SD_SEND` | `0x1 (1)` | ပို့တာ ပိတ် (FIN ပို့တယ်) |
| `SD_BOTH` | `0x2 (2)` | နှစ်ခုလုံး ပိတ် |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `SOCKET` | Network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle နဲ့ ဆင်ပေမဲ့ handle မဟုတ် — ပိတ်ရင် closesocket သုံးရတယ် |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| **Socket** | network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle မဟုတ်၊ closesocket နဲ့ ပိတ်ရတယ် |

## Return value

အောင်မြင်ရင် `0`၊ ကျရင် `SOCKET_ERROR`။ `WSAGetLastError()` နဲ့ စစ် — မချိတ်ရသေးတဲ့ socket မှာ ခေါ်ရင် `WSAENOTCONN` လာတယ်။

## Example

```c
// Graceful ပိတ်နည်း: ပို့တာရပ်၊ တစ်ဖက်က ပိတ်တဲ့အထိ ဖတ်၊ ပြီးမှ ပိတ်
shutdown(s, SD_SEND);
char buf[1024];
while (recv(s, buf, sizeof(buf), 0) > 0) { /* ကျန်တာ စုဖတ် */ }
closesocket(s);
```
