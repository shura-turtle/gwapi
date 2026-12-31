---
name: WinHttpCrackUrl
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  URL စာသားကို scheme/host/port/path/query အပိုင်းလိုက် ခွဲထုတ်တာ။
why_use: >-
  URL ကနေ host နဲ့ path ကို ကိုယ်တိုင် parse မလုပ်ဘဲ ခွဲယူဖို့ — WinHttpConnect/OpenRequest မခေါ်ခင် သုံးတယ်။
related: [WinHttpCreateUrl, WinHttpConnect]
pitfalls:
  - "URL_COMPONENTS ရဲ့ dwStructSize ကို `sizeof(URL_COMPONENTS)` ဖြည့်ရမယ်၊ လိုတဲ့ အပိုင်းအတွက် buffer ဒါမှမဟုတ် length -1 ပေးရတယ်။"
  - "Buffer မပေးဘဲ length ပဲ 0 ထားရင် အဲဒီအပိုင်း မရဘူး။"
keywords: [winhttp, url ခွဲ, parse]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpCrackUrl(
  LPCWSTR          pwszUrl,
  DWORD            dwUrlLength,
  DWORD            dwFlags,
  LPURL_COMPONENTS lpUrlComponents
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| pwszUrl | <span class="sal sal-in">[in]</span> | LPCWSTR | ခွဲမယ့် URL စာသား၊ ဥပမာ `L"https://example.com/a?b=1"` |
| dwUrlLength | <span class="sal sal-in">[in]</span> | DWORD | URL အရှည် (လုံး)။ 0 ဆိုရင် null-terminated လို့ ယူတယ် |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | Flag များ — `ICU_ESCAPE` စသည်။ Values page ကြည့် |
| lpUrlComponents | <span class="sal sal-in">[in]</span> | URL_COMPONENTS | အပိုင်းတွေကို လက်ခံရရှိမယ့် URL_COMPONENTS struct ရဲ့ လိပ်စာ — API က ဒီထဲ ရေးပေးတယ် |

## Values

**[dwFlags — ICU_* Values →](/gwapi/api/winhttpcrackurl/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `URL_COMPONENTS` | URL ကို scheme/host/port/path စသည် အပိုင်းလိုက် ခွဲထားတဲ့ struct။ dwStructSize ကို အရင် ဖြည့်ရတယ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
URL_COMPONENTS uc = { sizeof(uc) };
uc.dwHostNameLength = (DWORD)-1;
uc.dwUrlPathLength = (DWORD)-1;
WinHttpCrackUrl(L"https://example.com/a", 0, 0, &uc);
```

## Malicious usage

**Attacker view** — **Technique — C2 URL parsing။** Config ထဲက C2 URL ကို host/path ခွဲပြီး WinHttpConnect/OpenRequest ကို ဆက်ပေးတဲ့ chain မှာ ဒါ ပါတတ်တယ်။

**Defender view** — Hardcoded URL စာသားနဲ့ ဒီ API တွဲသုံးထားတဲ့ binary တွေကို string analysis မှာ ရှာပါ။

Defense — URL/domain reputation filtering ထားပါ။
