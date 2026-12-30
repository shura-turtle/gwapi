---
name: RegEnumKeyExW
dll: advapi32.dll
header: winreg.h
category: registry
status: documented
min_windows: Windows XP+
summary: >-
  Key တစ်ခုအောက်က subkey တွေကို တစ်ခုချင်း စာရင်းထုတ်တာ။
why_use: >-
  ဘာတွေရှိလဲ မသိတဲ့ key ကို လျှောက်စစ်ဖို့။ ဥပမာ uninstall စာရင်းထဲက program တွေ ထုတ်တာ။
related: [RegEnumValueW, RegOpenKeyExW]
pitfalls:
  - "Index ကို 0 ကနေ စပြီး ERROR_NO_MORE_ITEMS (259) ရတဲ့ထိ တိုးသွားရတယ်။"
  - "ကြားမှာ key အသစ်ထည့်�/ဖျက်ရင် စာရင်း လွဲသွားနိုင်တယ်။"
keywords: [registry, enum, subkey စာရင်း, list]
last_updated: "2026-12-30"
---

## Prototype

```c
LSTATUS RegEnumKeyExW(
  HKEY      hKey,
  DWORD     dwIndex,
  LPWSTR    lpName,
  LPDWORD   lpcchName,
  LPDWORD   lpReserved,
  LPWSTR    lpClass,
  LPDWORD   lpcchClass,
  PFILETIME lpftLastWriteTime
);
```

## Parameter များ

| Parameter | အဓိပ္ပာယ် |
|---|---|
| hKey | ဖွင့်ထားတဲ့ လက်မှတ်နံပါတ် (handle) |
| dwIndex | ဘယ်နှခုမြောက်လဲ — 0 ကနေစ |
| lpName | Subkey နာမည် ထည့်မယ့် buffer |
| lpcchName | Buffer အရွယ်အစား (စာလုံးအရေအတွက်) ဝင်၊ နာမည်အရှည် ထွက်။ ခေါ်တိုင်း ပြန်သတ်မှတ်ရတယ် |
| lpReserved | NULL |
| lpClass / lpcchClass | ပုံမှန် NULL |
| lpftLastWriteTime | နောက်ဆုံးပြင်ချိန်။ မလိုရင် NULL |

## တန်ဖိုးများ

**[samDesired (KEY_*), hKey (HKEY_*), Value အမျိုးအစား, ulOptions / dwOptions, lpdwDisposition တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/regenumkeyexw/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPDWORD` | DWORD variable ရဲ့ လိပ်စာ — API က အဖြေကိန်းကို အဲဒီနေရာမှာ ရေးပေးဖို့ |
| `LPWSTR` | Unicode စာသား ထည့်မယ့် buffer ရဲ့ လိပ်စာ။ API က ဒီနေရာမှာ စာသား ရေးပေးတယ် — buffer အရွယ် လောက်အောင် ကြိုပေးရတယ် |
| `HKEY` | Registry key (folder လိုဟာ) ရဲ့ လက်မှတ်နံပါတ်။ ပိတ်ရင် RegCloseKey (CloseHandle မဟုတ်) |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |

## Return value

`ERROR_SUCCESS`၊ ကုန်သွားရင် `ERROR_NO_MORE_ITEMS`။

## Example

```c
for (DWORD i = 0; ; i++) {
    wchar_t name[256]; DWORD len = 256;
    LSTATUS s = RegEnumKeyExW(h, i, name, &len, NULL, NULL, NULL, NULL);
    if (s == ERROR_NO_MORE_ITEMS) break;
    if (s == ERROR_SUCCESS) wprintf(L"%s\n", name);
}
```
