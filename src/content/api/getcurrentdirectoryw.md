---
name: GetCurrentDirectoryW
dll: kernel32.dll
header: winbase.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  လက်ရှိ process ရဲ့ current directory (relative လမ်းကြောင်းတွေ အခြေခံတဲ့ folder) ကို မေးတာ။
why_use: >-
  Relative လမ်းကြောင်း ဘာကြောင့် ဒီနေရာ ရောက်သွားလဲ စစ်ဖို့၊ log ပြဖို့ သုံးတယ်။
related: [SetCurrentDirectoryW, GetFullPathNameW, SearchPathW]
pitfalls:
  - "Current directory က process တစ်ခုလုံးအတွက် တစ်ခုပဲ — thread တွေ အတူသုံးတယ်။ တစ်နေရာက ပြောင်းရင် ကျန်တဲ့နေရာပါ လိုက်ပြောင်းတယ်။"
  - "Buffer မလောက်ရင် လိုအပ်တဲ့ အရွယ်ကို ပြန်ပေးတယ်။"
keywords: [current directory, cwd, working directory, GetCurrentDirectoryA]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD GetCurrentDirectoryW(
  DWORD  nBufferLength,
  LPWSTR lpBuffer
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| nBufferLength | <span class="sal sal-in">[in]</span> | DWORD | lpBuffer အရွယ်အစား (စာလုံး) |
| lpBuffer | <span class="sal sal-out">[out]</span> | LPWSTR | Current directory လမ်းကြောင်း ထည့်ပေးမယ့် buffer |

## Values

**[Return value Values →](/gwapi/api/getcurrentdirectoryw/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPWSTR` | Unicode စာသား ထည့်လို့ရတဲ့ buffer ရဲ့ လိပ်စာ။ API က ဒီထဲ ရေးပေးတယ် |

## Return value

အောင်မြင်ရင် လမ်းကြောင်း အရှည် (`\0` မပါ)။ Buffer မလောက်ရင် လိုအပ်တဲ့ အရွယ် (`\0` ပါ)။ ကျရင် `0`။

## Example

```c
WCHAR cwd[MAX_PATH];
if (GetCurrentDirectoryW(MAX_PATH, cwd)) wprintf(L"cwd: %s\n", cwd);
```

## Malicious usage

**Attacker view** — Current directory က user ထိန်းချုပ်တဲ့ folder (ဥပမာ Downloads) ဖြစ်နေရင် relative နာမည်နဲ့ DLL/program ရှာတဲ့ program တွေက အတုဖိုင်ကို load လုပ်မိနိုင်တယ် (binary planting)။

**Defender view** — Defense — relative လမ်းကြောင်းအစား အပြည့်အစုံ လမ်းကြောင်း သုံးပြီး current directory ကို မယုံပါနဲ့။
