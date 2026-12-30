---
name: RegSetValueExW
dll: advapi32.dll
header: winreg.h
category: registry
status: documented
min_windows: Windows XP+
summary: >-
  Registry value တစ်ခု ရေးတာ/ပြင်တာ။ မရှိရင် အသစ်ဖြစ်သွားတယ်။
why_use: >-
  Setting သိမ်းဖို့။ ဥပမာ Run key မှာ startup entry ထည့်တာ — malware တွေ persistence အတွက် အသုံးအများဆုံး နေရာတစ်ခုလည်း ဖြစ်တယ်။
related: [RegCreateKeyExW, RegQueryValueExW, RegDeleteValueW]
pitfalls:
  - "REG_SZ ရေးရင် size မှာ null terminator အပါ တွက်ရတယ် — (wcslen+1)*sizeof(wchar_t)။"
  - "HKLM အောက်မှာ ရေးချင်ရင် admin လိုတယ်။ HKCU ကတော့ ကိုယ့် user အတွက် လွတ်လပ်တယ်။"
keywords: [registry, value ရေး, set, persistence, run key]
last_updated: "2026-12-30"
---

## Prototype

```c
LSTATUS RegSetValueExW(
  HKEY       hKey,
  LPCWSTR    lpValueName,
  DWORD      Reserved,
  DWORD      dwType,
  const BYTE *lpData,
  DWORD      cbData
);
```

## Parameter များ

| Parameter | အဓိပ္ပာယ် |
|---|---|
| hKey | KEY_WRITE နဲ့ ဖွင့်ထားတဲ့ လက်မှတ်နံပါတ် (handle) |
| lpValueName | Value နာမည် |
| Reserved | 0 |
| dwType | `REG_SZ` စာလုံး၊ `REG_DWORD` နံပါတ်၊ `REG_EXPAND_SZ` %PATH% လို expand ရတဲ့ စာလုံး၊ `REG_BINARY` |
| lpData | ရေးမယ့် data |
| cbData | Data အရွယ်အစား (bytes) |

## တန်ဖိုးများ

**[samDesired (KEY_*), hKey (HKEY_*), Value အမျိုးအစား, ulOptions / dwOptions, lpdwDisposition တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/regsetvalueexw/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `HKEY` | Registry key (folder လိုဟာ) ရဲ့ လက်မှတ်နံပါတ်။ ပိတ်ရင် RegCloseKey (CloseHandle မဟုတ်) |

## Return value

`ERROR_SUCCESS` ဒါမှမဟုတ် error code။

## Example

```c
const wchar_t *path = L"C:\\MyApp\\app.exe";
RegSetValueExW(h, L"MyApp", 0, REG_SZ,
    (const BYTE*)path, (wcslen(path) + 1) * sizeof(wchar_t));

DWORD v = 1;
RegSetValueExW(h, L"Enabled", 0, REG_DWORD, (BYTE*)&v, sizeof(v));
```
