---
name: RegEnumValueW
dll: advapi32.dll
header: winreg.h
category: registry
status: documented
min_windows: Windows XP+
summary: >-
  Key တစ်ခုထဲက value တွေကို နာမည်ရော data ရော တစ်ခုချင်း စာရင်းထုတ်တာ။
why_use: >-
  Run key လို နေရာမှာ ဘာတွေရှိလဲ အကုန်စစ်ဖို့ — persistence စစ်ဆေးတဲ့ အခြေခံ။
related: [RegEnumKeyExW, RegQueryValueExW]
pitfalls:
  - "Buffer size နှစ်ခုလုံး (နာမည်ရော data ရော) ခေါ်တိုင်း ပြန်သတ်မှတ်ရတယ်။"
keywords: [registry, enum, value စာရင်း, run key]
last_updated: "2026-12-30"
---

## Prototype

```c
LSTATUS RegEnumValueW(
  HKEY    hKey,
  DWORD   dwIndex,
  LPWSTR  lpValueName,
  LPDWORD lpcchValueName,
  LPDWORD lpReserved,
  LPDWORD lpType,
  LPBYTE  lpData,
  LPDWORD lpcbData
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | ဖွင့်ထားတဲ့ handle |
| dwIndex | <span class="sal sal-in">[in]</span> | 0 ကနေစ |
| lpValueName / lpcchValueName | <span class="sal sal-inout">[in, out]</span> | နာမည် buffer နဲ့ အရွယ်အစား |
| lpReserved | <span class="sal sal-reserved">[reserved]</span> | NULL |
| lpType | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | အမျိုးအစား ပြန်ပြောတယ် |
| lpData / lpcbData | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | Data buffer နဲ့ အရွယ်အစား။ NULL ဆိုရင် နာမည်ပဲ ယူတာ |

## Values

**[samDesired (KEY_*), hKey (HKEY_*), Value အမျိုးအစား, ulOptions / dwOptions, lpdwDisposition Values →](/gwapi/api/regenumvaluew/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPDWORD` | DWORD variable ရဲ့ လိပ်စာ — API က အဖြေကိန်းကို အဲဒီနေရာမှာ ရေးပေးဖို့ |
| `LPWSTR` | Unicode စာသား ထည့်မယ့် buffer ရဲ့ လိပ်စာ။ API က ဒီနေရာမှာ စာသား ရေးပေးတယ် — buffer အရွယ် လောက်အောင် ကြိုပေးရတယ် |
| `HKEY` | Registry key (folder လိုဟာ) ရဲ့ handle။ ပိတ်ရင် RegCloseKey (CloseHandle မဟုတ်) |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |

## Return value

`ERROR_SUCCESS`၊ ကုန်ရင် `ERROR_NO_MORE_ITEMS`၊ buffer သေးရင် `ERROR_MORE_DATA`။

## Example

```c
for (DWORD i = 0; ; i++) {
    wchar_t name[256]; DWORD nlen = 256, type;
    BYTE data[512]; DWORD dlen = sizeof(data);
    LSTATUS s = RegEnumValueW(h, i, name, &nlen, NULL, &type, data, &dlen);
    if (s == ERROR_NO_MORE_ITEMS) break;
    if (s == ERROR_SUCCESS) wprintf(L"%s (type %lu)\n", name, type);
}
```
