---
name: RegFlushKey
dll: advapi32.dll
header: winreg.h
category: registry
status: documented
min_windows: Windows XP+
summary: >-
  Registry ပြောင်းထားတာတွေကို disk ပေါ် ချက်ချင်း ရေးချခိုင်းတာ။
why_use: >-
  ပုံမှန်အားဖြင့် မလိုဘူး — Windows က သူ့ဘာသာ နောက်မှ ရေးတယ်။ Power ပြတ်ရင် မပျောက်စေချင်တဲ့ အရေးကြီး setting အတွက်ပဲ သုံးတယ်။
related: [RegSetValueExW, RegCloseKey]
pitfalls:
  - "နှေးတယ် — disk I/O အတင်းလုပ်ခိုင်းတာမို့ မကြာခဏ မခေါ်နဲ့။"
keywords: [registry, flush, disk ရေး]
last_updated: "2026-12-30"
---

## Prototype

```c
LSTATUS RegFlushKey(
  HKEY hKey
);
```

## Parameter များ

| Parameter | အဓိပ္ပာယ် |
|---|---|
| hKey | Flush လုပ်မယ့် key ရဲ့ လက်မှတ်နံပါတ် (handle) |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### Return value — LSTATUS error code အဓိကများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `ERROR_SUCCESS` | `0x0 (0)` | အောင်မြင်တယ် |
| `ERROR_INVALID_HANDLE` | `0x6 (6)` | Handle မမှန်ဘူး |
| `ERROR_ACCESS_DENIED` | `0x5 (5)` | ခွင့်မပြုဘူး |
| `ERROR_FILE_NOT_FOUND` | `0x2 (2)` | Key မတွေ့ဘူး |
| `ERROR_MORE_DATA` | `0xEA (234)` | Buffer မလုံလောက် |
| `ERROR_NO_MORE_ITEMS` | `0x103 (259)` | ထပ် မရှိတော့ဘူး |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HKEY` | Registry key (folder လိုဟာ) ရဲ့ လက်မှတ်နံပါတ်။ ပိတ်ရင် RegCloseKey (CloseHandle မဟုတ်) |

## Return value

`ERROR_SUCCESS` ဒါမှမဟုတ် error code။

## Example

```c
RegSetValueExW(h, L"Critical", 0, REG_DWORD, (BYTE*)&v, sizeof(v));
RegFlushKey(h);   /* disk ပေါ် တကယ်ရောက်အောင် */
```
