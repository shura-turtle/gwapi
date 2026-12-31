---
name: WSAPoll
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows Vista+
summary: >-
  select ရဲ့ ခေတ်မီပုံစံ။ Socket တွေကို array တစ်ခုထဲ ထည့်ပြီး ဘယ်ဟာ အဆင်သင့်ဖြစ်ပြီလဲ စောင့်ကြည့်တာ။
why_use: >-
  select ရဲ့ fd_set က 64 ခုပဲ ဆန့်ပြီး loop တိုင်း ပြန်ဆောက်ရတယ်။ WSAPoll က array ဆိုတော့ အရေအတွက် ကန့်သတ်ချက် မရှိသလောက်ပဲ၊ ပြန်ဆောက်စရာလည်း မလိုဘူး။ Socket များတဲ့ server တွေအတွက် ပိုကောင်းတယ်။
related: [select, recv, accept]
pitfalls:
  - "events မှာ ကိုယ်စောင့်ချင်တာ ထည့်၊ revents မှာ တကယ်ဖြစ်တာ ပြန်လာတယ်။ နှစ်ခုကို မရောနဲ့။"
  - "POLLERR/POLLHUP က မတောင်းလည်း ပြန်လာတယ် — revents စစ်ရင် ဒါတွေပါ စစ်၊ မဟုတ်ရင် သေနေတဲ့ socket ကို အမြဲဖတ်နေမိမယ်။"
  - "Windows Vista အောက်မှာ မရှိဘူး။ XP ထောက်ပံ့ရမယ်ဆိုရင် select သုံး။"
keywords: [wsapoll, poll, pollin, pollout, select အစား]
last_updated: "2026-12-30"
---

## Prototype

```c
int WSAPoll(
  WSAPOLLFD *fdArray,
  ULONG     fds,
  INT       timeout
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| fdArray | <span class="sal sal-inout">[in, out]</span> | WSAPOLLFD* | စောင့်မယ့် socket array။ တစ်ခုချင်းမှာ `fd` (socket)၊ `events` (စောင့်ချင်တာ)၊ `revents` (တကယ်ဖြစ်တာ) ပါတယ် |
| fds | <span class="sal sal-in">[in]</span> | ULONG | Array ထဲက အရေအတွက် |
| timeout | <span class="sal sal-in">[in]</span> | INT | Millisecond နဲ့ စောင့်ချိန်။ `-1` ဆို အမြဲစောင့်၊ `0` ဆို ချက်ချင်းပြန် |

## Values

**[events / revents Values →](/gwapi/api/wsapoll/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `INT` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| **Socket** | network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle မဟုတ်၊ closesocket နဲ့ ပိတ်ရတယ် |

## Return value

ဖြစ်ရပ်ရှိတဲ့ socket အရေအတွက်။ `0` = timeout ပြည့်တယ်။ `SOCKET_ERROR` = ကျတယ်၊ `WSAGetLastError()` စစ်။ အသေးစိတ်ကို တစ်ခုချင်းရဲ့ `revents` မှာ ကြည့် — `POLLIN` = ဖတ်လို့ရပြီ၊ `POLLOUT` = ပို့လို့ရပြီ၊ `POLLERR` = error ဖြစ်တယ်။

## Example

```c
WSAPOLLFD pfd;
pfd.fd = s;
pfd.events = POLLIN;
pfd.revents = 0;

int r = WSAPoll(&pfd, 1, 5000);  // 5 စက္ကန့် စောင့်
if (r > 0 && (pfd.revents & POLLIN)) {
    // data ရောက်လာပြီ — recv လုပ်လို့ရပြီ
}
```
