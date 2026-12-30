---
title: "WSAPoll တန်ဖိုးများ"
api: "WSAPoll"
slug_ref: "wsapoll"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## events / revents — POLL* flag အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `POLLRDNORM` | `0x0100` | ပုံမှန် data ဖတ်လို့ရပြီ |
| `POLLRDBAND` | `0x0200` | Priority data ဖတ်လို့ရပြီ |
| `POLLIN` | `0x0300` | POLLRDNORM \| POLLRDBAND |
| `POLLPRI` | `0x0400` | အရေးပေါ် data ရှိပြီ |
| `POLLWRNORM` | `0x0010` | ရေးလို့ရပြီ |
| `POLLOUT` | `0x0010` | POLLWRNORM နဲ့ တူတူပဲ |
| `POLLWRBAND` | `0x0020` | Priority data ရေးလို့ရပြီ |
| `POLLERR` | `0x0001` | Error ဖြစ်ပြီ |
| `POLLHUP` | `0x0002` | တစ်ဖက်က ပိတ်လိုက်ပြီ |
| `POLLNVAL` | `0x0004` | Socket မမှန်ဘူး |
