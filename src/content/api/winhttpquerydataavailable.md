---
name: WinHttpQueryDataAvailable
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  အခု ဖတ်လို့ရတဲ့ body byte ဘယ်လောက်ရှိလဲ မေးတာ။
why_use: >-
  Buffer အရွယ်အစား ကြိုသိပြီး ဖတ်ဖို့၊ ဒါမှမဟုတ် data စောင့်ဖို့။
related: [WinHttpReadData, WinHttpReceiveResponse]
pitfalls:
  - "0 ပြန်ရင် body ကုန်ပြီ ဒါမှမဟုတ် data မရောက်သေးဘူး — async မှာ callback စောင့်။"
  - "ဒါက blocking ဖြစ်နိုင်တယ် — data မရှိရင် စောင့်နေတတ်တယ်။"
keywords: [winhttp, data ရှိလား, body အရွယ်]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpQueryDataAvailable(
  HINTERNET hRequest,
  LPDWORD   lpdwNumberOfBytesAvailable
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hRequest | <span class="sal sal-in">[in]</span> | HINTERNET | Request handle — ReceiveResponse လုပ်ပြီးသား |
| lpdwNumberOfBytesAvailable | <span class="sal sal-out">[out]</span> | LPDWORD | ဖတ်လို့ရတဲ့ byte အရေအတွက်ကို လက်ခံရရှိမယ့် DWORD ရဲ့ လိပ်စာ |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HINTERNET` | WinHTTP session/connection/request ရဲ့ handle။ ပိတ်ရင် WinHttpCloseHandle |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPDWORD` | DWORD တစ်ခုရဲ့ လိပ်စာ — API က တန်ဖိုးကို အဲဒီနေရာမှာ ရေးပေးတယ် (out parameter) |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
DWORD avail = 0;
if (WinHttpQueryDataAvailable(req, &avail) && avail > 0) { /* read */ }
```
