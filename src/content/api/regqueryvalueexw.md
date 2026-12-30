---
name: RegQueryValueExW
dll: advapi32.dll
header: winreg.h
category: registry
status: documented
min_windows: Windows XP+
summary: >-
  Registry key ထဲက value တစ်ခုကို ဖတ်တာ — စာလုံး (REG_SZ), နံပါတ် (REG_DWORD), binary data စသည်။
why_use: >-
  Setting ဖတ်ဖို့ အဓိက API။ ဥပမာ program version, install path တွေ ဖတ်တာ။
related: [RegOpenKeyExW, RegSetValueExW]
pitfalls:
  - "Buffer အရွယ်အစားကို အရင်မေးရတယ် — ပထမတစ်ခါ lpData NULL နဲ့ ခေါ်ပြီး လိုတဲ့ size ယူ၊ ပြီးမှ buffer ပေးပြီး ပြန်ခေါ်။"
  - "REG_SZ ဖတ်ရင် null terminator ပါမပါ မသေချာဘူး — ကိုယ့်ဘာသာ terminator ထည့်ထား။"
keywords: [registry, value ဖတ်, query, setting]
last_updated: "2026-12-30"
---

## Prototype

```c
LSTATUS RegQueryValueExW(
  HKEY    hKey,
  LPCWSTR lpValueName,
  LPDWORD lpReserved,
  LPDWORD lpType,
  LPBYTE  lpData,
  LPDWORD lpcbData
);
```

## Parameter များ

| Parameter | အဓိပ္ပာယ် |
|---|---|
| hKey | ဖွင့်ထားတဲ့ key ရဲ့ လက်မှတ်နံပါတ် (handle) |
| lpValueName | Value နာမည်။ NULL/"" ဆိုရင် default value |
| lpReserved | NULL ပဲပေး |
| lpType | အမျိုးအစား ပြန်ပြောတယ် — `REG_SZ`, `REG_DWORD`, `REG_BINARY` |
| lpData | Data ထည့်မယ့် buffer။ NULL ဆိုရင် size ပဲ မေးတာ |
| lpcbData | Buffer အရွယ်အစား ဝင်၊ တကယ်လိုတဲ့/ရေးတဲ့ အရွယ်အစား ထွက် |

## တန်ဖိုးများ

**[samDesired (KEY_*), hKey (HKEY_*), Value အမျိုးအစား, ulOptions / dwOptions, lpdwDisposition တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/regqueryvalueexw/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPDWORD` | DWORD variable ရဲ့ လိပ်စာ — API က အဖြေကိန်းကို အဲဒီနေရာမှာ ရေးပေးဖို့ |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `HKEY` | Registry key (folder လိုဟာ) ရဲ့ လက်မှတ်နံပါတ်။ ပိတ်ရင် RegCloseKey (CloseHandle မဟုတ်) |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |

## Return value

`ERROR_SUCCESS`၊ buffer သေးရင် `ERROR_MORE_DATA` (234) နဲ့ လိုတဲ့ size ပြန်ပြောတယ်။ Value မရှိရင် `ERROR_FILE_NOT_FOUND`။

## Example

```c
DWORD type, size = 0;
RegQueryValueExW(h, L"InstallPath", NULL, &type, NULL, &size);
wchar_t *buf = malloc(size);
RegQueryValueExW(h, L"InstallPath", NULL, &type, (LPBYTE)buf, &size);
```
