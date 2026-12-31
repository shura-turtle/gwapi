---
name: WinHttpReadData
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Response body ကို buffer ထဲ ဖတ်ထည့်တာ။ တစ်ခါဖတ်ရုံနဲ့ အကုန်မရတတ်လို့ loop ပတ်ဖတ်ရတယ်။
why_use: >-
  Download / API response body ရယူဖို့ အဓိက function။
related: [WinHttpReceiveResponse, WinHttpQueryDataAvailable, WinHttpReadDataEx]
pitfalls:
  - "ဖတ်ရတဲ့ byte အရေအတွက် 0 ဖြစ်ရင် body ကုန်ပြီ — အဲဒါ error မဟုတ်ဘူး။"
  - "Buffer အရွယ်ထက် ပိုမဖတ်ဘူး — ကျန်တာ နောက်တစ်ခါ ခေါ်မှ ရတယ်။"
keywords: [winhttp, body ဖတ်, download]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpReadData(
  HINTERNET hRequest,
  LPVOID    lpBuffer,
  DWORD     dwNumberOfBytesToRead,
  LPDWORD   lpdwNumberOfBytesRead
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hRequest | <span class="sal sal-in">[in]</span> | HINTERNET | Request handle — ReceiveResponse လုပ်ပြီးသား |
| lpBuffer | <span class="sal sal-out">[out]</span> | LPVOID | Data လက်ခံမယ့် buffer — API က ဒီထဲကို body byte တွေ ရေးပေးတယ် |
| dwNumberOfBytesToRead | <span class="sal sal-in">[in]</span> | DWORD | Buffer အရွယ်အစား (byte) |
| lpdwNumberOfBytesRead | <span class="sal sal-out">[out]</span> | LPDWORD | တကယ်ဖတ်ရတဲ့ byte အရေအတွက်ကို လက်ခံရရှိမယ့် DWORD ရဲ့ လိပ်စာ |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HINTERNET` | WinHTTP session/connection/request ရဲ့ handle။ ပိတ်ရင် WinHttpCloseHandle |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPDWORD` | DWORD တစ်ခုရဲ့ လိပ်စာ — API က တန်ဖိုးကို အဲဒီနေရာမှာ ရေးပေးတယ် (out parameter) |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် `TRUE` (byte 0 = body ကုန်)၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
char buf[8192]; DWORD got = 0;
while (WinHttpReadData(req, buf, sizeof(buf), &got) && got > 0) {
    fwrite(buf, 1, got, stdout);
}
```

## Malicious usage

**Attacker view** — **Technique — Ingress Tool Transfer (MITRE ATT&CK T1105)။** နောက်ထပ် payload / tool ကို ဒီ loop နဲ့ ဆွဲချတာ အတွေ့များတယ် — buffer ထဲ ဖတ်ပြီး memory ထဲမှာပဲ execute လုပ်ရင် disk ပေါ် file မကျန်ဘူး။

**Defender view** — Network read ပြီးနောက် VirtualAlloc + execute pattern၊ process memory မှာ PE header ရှာပါ။

Defense — download တွေကို proxy/AV scan ဖြတ်ခိုင်းပြီး memory execute ကို EDR နဲ့ စောင့်ကြည့်ပါ။
