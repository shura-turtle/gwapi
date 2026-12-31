---
name: RegDeleteKeyW
dll: advapi32.dll
header: winreg.h
category: registry
status: documented
min_windows: Windows XP+
summary: >-
  Registry key တစ်ခုလုံးကို ဖျက်တာ။ အောက်မှာ subkey ရှိရင် မဖျက်ပေးဘူး။
why_use: >-
  Setting အကုန်ရှင်းဖို့။ Subkey တွေရှိရင် အရင် တစ်ခုချင်း ဖျက်ရတယ် (ဒါမှမဟုတ် RegDeleteTreeW သုံး)။
related: [RegDeleteValueW, RegOpenKeyExW]
pitfalls:
  - "64-bit registry မှာ 32-bit program က ဖျက်ရင် WOW64 လွှဲခံရတာ သတိထား — KEY_WOW64_64KEY လိုနိုင်တယ် (RegDeleteKeyExW မှာ)။"
keywords: [registry, key ဖျက်, delete]
last_updated: "2026-12-30"
---

## Prototype

```c
LSTATUS RegDeleteKeyW(
  HKEY    hKey,
  LPCWSTR lpSubKey
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | အစ key ရဲ့ handle |
| lpSubKey | <span class="sal sal-in">[in]</span> | ဖျက်မယ့် subkey လမ်းကြောင်း |

## Values

**[samDesired (KEY_*), hKey (HKEY_*), Value အမျိုးအစား, ulOptions / dwOptions, lpdwDisposition Values →](/gwapi/api/regdeletekeyw/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `HKEY` | Registry key (folder လိုဟာ) ရဲ့ handle။ ပိတ်ရင် RegCloseKey (CloseHandle မဟုတ်) |

## Return value

`ERROR_SUCCESS`။ Subkey ကျန်နေရင် ကျတယ်။ Key မရှိရင် `ERROR_FILE_NOT_FOUND`။

## Example

```c
RegDeleteKeyW(HKEY_CURRENT_USER, L"Software\\MyApp");
```
