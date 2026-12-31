---
name: GetWindowsDirectoryW
dll: kernel32.dll
header: sysinfoapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Windows တင်ထားတဲ့ folder လမ်းကြောင်း ပေးတာ၊ ပုံမှန် C:\Windows။
  A version က GetWindowsDirectoryA။
why_use: >-
  Windows folder ထဲက ဖိုင်တွေ ရှာဖို့ သုံးတယ်။ C:\Windows လို့
  ကိန်းသေ ရေးမထားဘဲ ဒီ API နဲ့ မေးတာ မှန်တဲ့နည်း — Windows က
  တခြား drive/folder မှာ ရှိနိုင်တယ်။
related: [GetSystemDirectoryW, ExpandEnvironmentStringsW]
pitfalls:
  - "ကိုယ့် program ရဲ့ data/config ကို Windows folder ထဲ မသိမ်းနဲ့။ User ရဲ့ AppData folder က မှန်တဲ့နေရာ။"
keywords: [windows directory, GetWindowsDirectoryA, windows folder, လမ်းကြောင်း]
last_updated: "2026-12-30"
---

## Prototype

```c
UINT GetWindowsDirectoryW(
  LPWSTR lpBuffer,
  UINT   uSize
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpBuffer | <span class="sal sal-out">[out]</span> | LPWSTR | လမ်းကြောင်း လက်ခံမယ့် buffer |
| uSize | <span class="sal sal-in">[in]</span> | UINT | Buffer အရွယ်အစား (စာလုံး) |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `MAX_PATH` | `0x104 (260)` | ပုံမှန် လမ်းကြောင်း အရှည်ဆုံး — ရှည်တဲ့ လမ်းကြောင်းဆို buffer ကြီးကြီး ပေး |
| `ERROR_INSUFFICIENT_BUFFER` | `0x7A (122)` | Buffer မလုံလောက်ရင် ဒီ error |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPWSTR` | Unicode စာသား ထည့်မယ့် buffer ရဲ့ လိပ်စာ။ API က ဒီနေရာမှာ စာသား ရေးပေးတယ် — buffer အရွယ် လောက်အောင် ကြိုပေးရတယ် |
| `UINT` | 32-bit အပေါင်းကိန်း |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |

## Return value

အောင်မြင်ရင် လမ်းကြောင်း စာလုံးအရေအတွက် (အဆုံးသတ် `\0` မပါ) ပြန်တယ်။ Buffer သေးရင် လိုအပ်တဲ့ အရွယ်အစား (`\0` အပါ) ပြန်တယ် — အဲဒီတန်ဖိုးက `uSize` ထက် ကြီးနေရင် buffer ကြီးကြီး ယူပြီး ထပ်ခေါ်။ ကျရင် `0` + `GetLastError()`။

## Example

```c
WCHAR dir[MAX_PATH];
UINT n = GetWindowsDirectoryW(dir, MAX_PATH);
if (n && n < MAX_PATH)
    wprintf(L"windows dir: %s\n", dir);
```
