---
name: RegCloseKey
dll: advapi32.dll
header: winreg.h
category: registry
status: documented
min_windows: Windows XP+
summary: >-
  ဖွင့်ထားတဲ့ registry key handle ကို ပိတ်တာ။
why_use: >-
  Handle leak မဖြစ်အောင် သုံးပြီးရင် ပိတ်ရတယ်။ HKEY_LOCAL_MACHINE လို predefined key တွေကိုတော့ ပိတ်စရာမလိုဘူး (ပိတ်လည်း အန္တရာယ်မရှိ)။
related: [RegOpenKeyExW, RegCreateKeyExW]
pitfalls:
  - "ပိတ်ပြီးသား handle ကို ထပ်သုံးရင် error ရတယ်။"
keywords: [registry, close, ပိတ်]
last_updated: "2026-12-30"
---

## Prototype

```c
LSTATUS RegCloseKey(
  HKEY hKey
);
```

## Parameter များ

| Parameter | အဓိပ္ပာယ် |
|---|---|
| hKey | ပိတ်မယ့် registry key ရဲ့ လက်မှတ်နံပါတ် (handle) — RegOpenKeyExW / RegCreateKeyExW ကရတာ |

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
| **Registry key** | Registry (Windows ဆက်တင်သိုလှောင်ရာ) ထဲက folder လိုဟာ။ အထဲမှာ value (နာမည်=တန်ဖိုး) တွေ ရှိတယ် |

## Return value

`ERROR_SUCCESS` ဒါမှမဟုတ် error code။

## Example

```c
RegCloseKey(h);
h = NULL;
```
