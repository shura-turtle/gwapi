---
title: "ReadFileEx တန်ဖိုးများ"
api: "ReadFileEx"
slug_ref: "readfileex"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## ဆက်စပ် တန်ဖိုးများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `INVALID_HANDLE_VALUE` | `0xFFFFFFFF (-1)` | Port အသစ် ဆောက်မယ်လို့ ပြောတာ / ကျရင် ပြန်တာ |
| `INFINITE` | `0xFFFFFFFF` | အကန့်အသတ်မရှိ စောင့် |
| `ERROR_IO_PENDING` | `0x3E5 (997)` | Async I/O လုပ်နေတုန်း၊ မပြီးသေးဘူး |
| `ERROR_IO_INCOMPLETE` | `0x3E4 (996)` | Overlapped I/O မပြီးသေးဘူး |
| `FILE_FLAG_OVERLAPPED` | `0x40000000` | CreateFileW မှာ async ဖွင့်ဖို့ flag |

## Callback ပုံစံ

```c
VOID WINAPI Done(DWORD dwErrorCode, DWORD dwBytes, LPOVERLAPPED ov);
```

| Error | Hex | အဓိပ္ပာယ် |
|---|---|---|
| `ERROR_HANDLE_EOF` | `0x26 (38)` | ဖိုင်အဆုံး ရောက်ပြီ (callback မှာ လာတယ်) |
