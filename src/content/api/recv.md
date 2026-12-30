---
name: recv
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  ချိတ်ထားတဲ့ socket ကနေ data လက်ခံတာ။ တစ်ဖက်က ပို့သလောက်၊ buffer ဆန့်သလောက်ပဲ တစ်ခါရတယ်။
why_use: >-
  Server/client နှစ်ဖက်လုံး data ဖတ်ဖို့ သုံးတယ်။ Message တစ်ခုလုံး ရဖို့ loop နဲ့ စုဖတ်ရတာ များတယ်။
related: [send, accept, connect]
pitfalls:
  - "Return 0 ဆိုရင် တစ်ဖက်က connection ပိတ်သွားပြီ — error မဟုတ်ဘူး၊ ဒါပေမယ့် loop က ထွက်ရမယ်။"
  - "တစ်ခါ recv လုပ်ရုံနဲ့ message အပြည့်ရမယ်လို့ မထင်နဲ့ — partial recv ပုံမှန်ပဲ။ အရှည်သိတဲ့ protocol နဲ့ စုဖတ်။"
keywords: [recv, လက်ခံ, ဖတ်, partial recv]
last_updated: "2026-12-30"
---

## Prototype

```c
int recv(
  SOCKET s,
  char   *buf,
  int    len,
  int    flags
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| s | SOCKET | ချိတ်ထားတဲ့ socket |
| buf | char* | လက်ခံမယ့် buffer |
| len | int | Buffer အရွယ်အစား |
| flags | int | ပုံမှန် `0`။ `MSG_PEEK` ဆိုရင် မဖျက်ဘဲ ကြည့်ရုံ |

## တန်ဖိုးများ

**[flags (MSG_*) တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/recv/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `SOCKET` | Network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle နဲ့ ဆင်ပေမဲ့ handle မဟုတ် — ပိတ်ရင် closesocket သုံးရတယ် |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |
| **Flags** | ရွေးချယ်စရာတွေကို bit တစ်ခုချင်းနဲ့ ဖွင့်/ပိတ် သတ်မှတ်တာ။ `|` (OR) နဲ့ ပေါင်းပေးရတယ်၊ ဥပမာ `GENERIC_READ | GENERIC_WRITE` |
| **Socket** | network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle မဟုတ်၊ closesocket နဲ့ ပိတ်ရတယ် |

## Return value

ရတဲ့ byte အရေအတွက်။ `0` = တစ်ဖက်က ပိတ်သွားပြီ။ `SOCKET_ERROR` = ကျတယ်၊ `WSAGetLastError()` စစ်။

## Example

```c
char buf[4096];
int n = recv(s, buf, sizeof(buf), 0);
if (n > 0) { /* n byte ရတယ် */ }
else if (n == 0) { /* တစ်ဖက်က ပိတ်သွားပြီ */ }
else { printf("recv fail: %d\n", WSAGetLastError()); }
```

