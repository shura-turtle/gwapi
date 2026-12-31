---
name: WinHttpSetOption
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Session/connection/request handle ပေါ်မှာ option သတ်မှတ်တာ — timeout၊ proxy၊ TLS protocol၊ cert စစ်ဆေးမှု စသည်။
why_use: >-
  WinHTTP အပြုအမူကို ထိန်းချုပ်ဖို့ အဓိက နေရာ။ Option တစ်ခုချင်းစီမှာ တန်ဖိုး အမျိုးအစား မတူဘူး။
related: [WinHttpQueryOption, WinHttpSetTimeouts]
pitfalls:
  - "`WINHTTP_OPTION_SECURITY_FLAGS` နဲ့ cert error တွေကို ignore လုပ်ရင် MITM အန္တရာယ် ရှိတယ် — production မှာ မလုပ်နဲ့။"
  - "Option တချို့က session မှာပဲ၊ တချို့က request မှာပဲ သတ်မှတ်လို့ရတယ် — မှားရင် `ERROR_WINHTTP_INVALID_OPTION` ကျတယ်။"
keywords: [winhttp, option သတ်မှတ်, tls, proxy, timeout]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpSetOption(
  HINTERNET hInternet,
  DWORD     dwOption,
  LPVOID    lpBuffer,
  DWORD     dwBufferLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hInternet | <span class="sal sal-in">[in]</span> | HINTERNET | Session / connection / request handle တစ်ခု |
| dwOption | <span class="sal sal-in">[in]</span> | DWORD | ဘယ် option လဲ ဆိုတဲ့ `WINHTTP_OPTION_*` တန်ဖိုး။ Values page ကြည့် |
| lpBuffer | <span class="sal sal-in">[in]</span> | LPVOID | Option တန်ဖိုး ရှိတဲ့ buffer — အမျိုးအစားက option အလိုက် ကွာတယ် (DWORD / စာသား / struct) |
| dwBufferLength | <span class="sal sal-in">[in]</span> | DWORD | lpBuffer ရဲ့ အရွယ်အစား (byte) |

## Values

**[dwOption — WINHTTP_OPTION_* Values →](/gwapi/api/winhttpsetoption/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HINTERNET` | WinHTTP session/connection/request ရဲ့ handle။ ပိတ်ရင် WinHttpCloseHandle |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
DWORD protocols = WINHTTP_FLAG_SECURE_PROTOCOL_TLS1_2 |
                  WINHTTP_FLAG_SECURE_PROTOCOL_TLS1_3;
WinHttpSetOption(session, WINHTTP_OPTION_SECURE_PROTOCOLS,
    &protocols, sizeof(protocols));
```

## Malicious usage

**Attacker view** — **Technique — Impair Defenses / cert validation bypass။** Malware က `WINHTTP_OPTION_SECURITY_FLAGS` မှာ `SECURITY_FLAG_IGNORE_UNKNOWN_CA | SECURITY_FLAG_IGNORE_CERT_CN_INVALID` စသည် ထည့်ပြီး self-signed cert နဲ့ C2 ကို ချိတ်တယ် — TLS ရှိပေမယ့် စစ်ဆေးမှု မရှိတော့ဘူး။

**Defender view** — Code ထဲမှာ SECURITY_FLAG_IGNORE_* constant တွေ၊ self-signed cert နဲ့ အပြင်ချိတ်နေတဲ့ process တွေကို ရှာပါ။

Defense — TLS inspection proxy မှာ cert validation ကို အတင်းလုပ်ပြီး ignore-flag သုံးတဲ့ binary တွေကို flag လုပ်ပါ။
