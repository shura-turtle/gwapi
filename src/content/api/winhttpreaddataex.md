---
name: WinHttpReadDataEx
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows 10 build 20348+
summary: >-
  WinHttpReadData ရဲ့ အသစ်ဗားရှင်း — flag နဲ့ property ထပ်ပေးလို့ရပြီး error code ကို တိုက်ရိုက် ပြန်ပေးတယ်။
why_use: >-
  HTTP/2/3 stream လို အဆင့်မြင့် read ထိန်းချုပ်မှု လိုမှ သုံး။ ပုံမှန်ဆိုရင် WinHttpReadData လုံလောက်တယ်။
related: [WinHttpReadData, WinHttpQueryDataAvailable]
pitfalls:
  - "Return တန်ဖိုးက BOOL မဟုတ်ဘူး — DWORD error code (`ERROR_SUCCESS` = 0 ဆိုရင် အောင်မြင်)။"
  - "ဗားရှင်းအဟောင်း Windows မှာ မရှိဘူး — GetProcAddress နဲ့ စစ်ပြီးမှ သုံး။"
keywords: [winhttp, body ဖတ်, readdataex]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD WinHttpReadDataEx(
  HINTERNET  hRequest,
  LPVOID     lpBuffer,
  DWORD      dwNumberOfBytesToRead,
  LPDWORD    lpdwNumberOfBytesRead,
  ULONGLONG  ullFlags,
  DWORD      cbProperty,
  const void *pvProperty
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hRequest | <span class="sal sal-in">[in]</span> | HINTERNET | Request handle — ReceiveResponse လုပ်ပြီးသား |
| lpBuffer | <span class="sal sal-out">[out]</span> | LPVOID | Data လက်ခံမယ့် buffer — API က ဒီထဲကို body byte တွေ ရေးပေးတယ် |
| dwNumberOfBytesToRead | <span class="sal sal-in">[in]</span> | DWORD | Buffer အရွယ်အစား (byte) |
| lpdwNumberOfBytesRead | <span class="sal sal-out">[out]</span> | LPDWORD | တကယ်ဖတ်ရတဲ့ byte အရေအတွက်ကို လက်ခံရရှိမယ့် DWORD ရဲ့ လိပ်စာ |
| ullFlags | <span class="sal sal-in">[in]</span> | ULONGLONG | Read flag များ — ပုံမှန် 0 |
| cbProperty | <span class="sal sal-in">[in]</span> | DWORD | pvProperty ရဲ့ အရွယ်အစား (byte)။ Optional — property မရှိရင် 0 |
| pvProperty | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | အပို property data။ Optional — မရှိရင် NULL |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HINTERNET` | WinHTTP session/connection/request ရဲ့ handle။ ပိတ်ရင် WinHttpCloseHandle |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPDWORD` | DWORD တစ်ခုရဲ့ လိပ်စာ — API က တန်ဖိုးကို အဲဒီနေရာမှာ ရေးပေးတယ် (out parameter) |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |
| `ULONGLONG` | 64-bit အပေါင်းကိန်း |

## Return value

`ERROR_SUCCESS` (0) ဆိုရင် အောင်မြင်၊ မဟုတ်ရင် Win32 error code တိုက်ရိုက် ပြန်တယ်။

## Example

```c
char buf[8192]; DWORD got = 0;
DWORD err = WinHttpReadDataEx(req, buf, sizeof(buf), &got, 0, 0, NULL);
if (err == ERROR_SUCCESS && got > 0) { /* use buf */ }
```
