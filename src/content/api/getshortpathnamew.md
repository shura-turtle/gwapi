---
name: GetShortPathNameW
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  ရှည်တဲ့ ဖိုင်နာမည်ကို "8.3" ပုံစံ တိုတို နာမည် (ဥပမာ `PROGRA~1`) အဖြစ် ပြောင်းပေးတာ။
why_use: >-
  Space ပါတဲ့ လမ်းကြောင်းကို ဟောင်း program/tool တွေဆီ ပေးရတဲ့အခါ သုံးတယ်။
related: [GetFullPathNameW, GetFileAttributesW, SearchPathW]
pitfalls:
  - "ဖိုင်တကယ်ရှိမှ ရတယ် — မရှိရင် ကျတယ်။ Volume မှာ 8.3 ပိတ်ထားရင် ရှည်တဲ့နာမည်ပဲ ပြန်ရနိုင်တယ်။"
  - "Buffer မလောက်ရင် လိုအပ်တဲ့ အရွယ်ကို ပြန်ပေးတယ်။"
keywords: [short path, "8.3", GetShortPathNameA]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD GetShortPathNameW(
  LPCWSTR lpszLongPath,
  LPWSTR  lpszShortPath,
  DWORD   cchBuffer
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpszLongPath | <span class="sal sal-in">[in]</span> | LPCWSTR | ရှည်တဲ့ လမ်းကြောင်း |
| lpszShortPath | <span class="sal sal-out">[out]</span> | LPWSTR | တိုတဲ့ လမ်းကြောင်း ထည့်ပေးမယ့် buffer |
| cchBuffer | <span class="sal sal-in">[in]</span> | DWORD | Buffer အရွယ်အစား (စာလုံး) |

## Values

**[Return value Values →](/gwapi/api/getshortpathnamew/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `LPWSTR` | Unicode စာသား ထည့်လို့ရတဲ့ buffer ရဲ့ လိပ်စာ။ API က ဒီထဲ ရေးပေးတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |

## Return value

အောင်မြင်ရင် တိုတဲ့ လမ်းကြောင်း အရှည်။ Buffer မလောက်ရင် လိုအပ်တဲ့ အရွယ်။ ကျရင် `0`။

## Example

```c
WCHAR shortPath[MAX_PATH];
if (GetShortPathNameW(L"C:\\Program Files\\app", shortPath, MAX_PATH))
    wprintf(L"%s\n", shortPath);
```

## Malicious usage

**Attacker view** — "8.3" တိုနာမည်ကို လမ်းကြောင်း စစ်ဆေးမှုတွေ ကျော်ဖို့ သုံးတယ် — blocklist မှာ ရှည်တဲ့နာမည်ပဲ ရှိရင် `PROGRA~1` ပုံစံနဲ့ ဝင်သွားနိုင်တယ်။

**Defender view** — Defense — လမ်းကြောင်း စစ်တဲ့အခါ short name ကိုပါ ရှည်တဲ့နာမည် ပြန်ပြောင်းပြီး စစ်ပါ၊ လိုရင် volume မှာ "8.3" ပိတ်ထားပါ။
