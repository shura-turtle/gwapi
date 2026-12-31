---
name: WinHttpSetStatusCallback
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Async WinHTTP အတွက် status callback function မှတ်ပုံတင်တာ — အဖြစ်အပျက်တိုင်း ပြန်ခေါ်ပေးတယ်။
why_use: >-
  Async mode (`WINHTTP_FLAG_ASYNC`) မှာ header/data ရပြီ၊ error ကျပြီ စသည် သိဖို့ မဖြစ်မနေ လိုတယ်။
related: [WinHttpOpen, WinHttpReceiveResponse]
pitfalls:
  - "Callback က တခြား thread ပေါ်မှာ လာတယ် — UI ကို တိုက်ရိုက် မထိနဲ့၊ thread-safe ဖြစ်အောင် လုပ်။"
  - "Handle ပိတ်ပြီးနောက်လည်း callback လာနိုင်သေးတယ် — context lifetime ကို သတိထား။"
keywords: [winhttp, async, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
WINHTTP_STATUS_CALLBACK WinHttpSetStatusCallback(
  HINTERNET               hInternet,
  WINHTTP_STATUS_CALLBACK lpfnInternetCallback,
  DWORD                   dwNotificationFlags,
  DWORD_PTR               dwReserved
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hInternet | <span class="sal sal-in">[in]</span> | HINTERNET | Session / request handle |
| lpfnInternetCallback | <span class="sal sal-in">[in]</span> | WINHTTP_STATUS_CALLBACK | Callback function ရဲ့ လိပ်စာ။ Optional — ဖြုတ်ချင်ရင် NULL |
| dwNotificationFlags | <span class="sal sal-in">[in]</span> | DWORD | ဘယ် အဖြစ်အပျက်တွေ သိချင်လဲ — `WINHTTP_CALLBACK_FLAG_*`။ Values page ကြည့် |
| dwReserved | <span class="sal sal-reserved">[reserved]</span> | DWORD_PTR | အမြဲ 0 (reserved) |

## Values

**[dwNotificationFlags — WINHTTP_CALLBACK_FLAG_* Values →](/gwapi/api/winhttpsetstatuscallback/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HINTERNET` | WinHTTP session/connection/request ရဲ့ handle။ ပိတ်ရင် WinHttpCloseHandle |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `DWORD_PTR` | Pointer အရွယ်နဲ့ တူတဲ့ ကိန်း (32-bit မှာ 4 byte၊ 64-bit မှာ 8 byte) |
| `WINHTTP_STATUS_CALLBACK` | WinHTTP က အဖြစ်အပျက် ဖြစ်တိုင်း ပြန်ခေါ်ပေးမယ့် callback function ရဲ့ လိပ်စာ |

## Return value

အရင် callback လိပ်စာ ပြန်တယ်။ ကျရင် `WINHTTP_INVALID_STATUS_CALLBACK` + `GetLastError()`။

## Example

```c
WinHttpSetStatusCallback(session, MyCallback,
    WINHTTP_CALLBACK_FLAG_ALL_NOTIFICATIONS, 0);
```
