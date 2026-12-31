---
name: RegCreateKeyExW
dll: advapi32.dll
header: winreg.h
category: registry
status: documented
min_windows: Windows XP+
summary: >-
  Registry key အသစ်ဆောက်တာ။ ရှိပြီးသားဆိုရင် ဖွင့်ပေးတယ် — ဆောက်တာရော ဖွင့်တာရော တစ်ခုတည်းနဲ့ ရတယ်။
why_use: >-
  Setting သိမ်းဖို့ key ရှိမရှိ မသေချာရင် ဒါကိုသုံး — ရှိရင် ဖွင့်၊ မရှိရင် ဆောက်ပေးတယ်။
related: [RegOpenKeyExW, RegSetValueExW]
pitfalls:
  - "dwDisposition ကို စစ်ရင် အသစ်ဆောက်တာလား (REG_CREATED_NEW_KEY) ရှိပြီးသားလား (REG_OPENED_EXISTING_KEY) သိရတယ်။"
keywords: [registry, key ဆောက်, create]
last_updated: "2026-12-30"
---

## Prototype

```c
LSTATUS RegCreateKeyExW(
  HKEY                        hKey,
  LPCWSTR                     lpSubKey,
  DWORD                       Reserved,
  LPWSTR                      lpClass,
  DWORD                       dwOptions,
  REGSAM                      samDesired,
  const LPSECURITY_ATTRIBUTES lpSecurityAttributes,
  PHKEY                       phkResult,
  LPDWORD                     lpdwDisposition
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | အစ key |
| lpSubKey | <span class="sal sal-in">[in]</span> | ဆောက်မယ့် လမ်းကြောင်း |
| Reserved | <span class="sal sal-reserved">[reserved]</span> | 0 ပဲပေး |
| lpClass | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | ပုံမှန် NULL |
| dwOptions | <span class="sal sal-in">[in]</span> | ပုံမှန် `REG_OPTION_NON_VOLATILE` (restart လုပ်လည်း ကျန်မယ်) |
| samDesired | <span class="sal sal-in">[in]</span> | `KEY_WRITE` စတဲ့ access |
| lpSecurityAttributes | <span class="sal sal-in">[in]</span> | ပုံမှန် NULL |
| phkResult | <span class="sal sal-out">[out]</span> | handle ပြန်ထည့်ပေးတယ် |
| lpdwDisposition | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | အသစ်လား ရှိပြီးသားလား ပြန်ပြောတယ်။ မလိုရင် NULL |

## Values

**[samDesired (KEY_*), hKey (HKEY_*), Value အမျိုးအစား, ulOptions / dwOptions, lpdwDisposition Values →](/gwapi/api/regcreatekeyexw/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPDWORD` | DWORD variable ရဲ့ လိပ်စာ — API က အဖြေကိန်းကို အဲဒီနေရာမှာ ရေးပေးဖို့ |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `LPWSTR` | Unicode စာသား ထည့်မယ့် buffer ရဲ့ လိပ်စာ။ API က ဒီနေရာမှာ စာသား ရေးပေးတယ် — buffer အရွယ် လောက်အောင် ကြိုပေးရတယ် |
| `LPSECURITY_ATTRIBUTES` | Security သတ်မှတ်ချက်နဲ့ handle ကို child process ဆက်ပေးမလား ဆိုတာ စုထားတဲ့ struct ရဲ့ လိပ်စာ။ ပုံမှန်ဆို `NULL` ပေးရုံနဲ့ ရတယ် |
| `HKEY` | Registry key (folder လိုဟာ) ရဲ့ handle။ ပိတ်ရင် RegCloseKey (CloseHandle မဟုတ်) |

## Return value

`ERROR_SUCCESS` ဒါမှမဟုတ် error code တိုက်ရိုက်။

## Example

```c
HKEY h; DWORD disp;
RegCreateKeyExW(HKEY_CURRENT_USER, L"Software\\MyApp", 0, NULL,
    REG_OPTION_NON_VOLATILE, KEY_WRITE, NULL, &h, &disp);
```


## Malicious usage

**Attacker view** — Registry Persistence (T1547.001) chain မှာ key အသစ် ဖန်တီးဖို့ သုံးတယ်။ သဘောတရားအရ တိုက်ခိုက်သူက Run key မရှိသေးရင် ဒီ API နဲ့ အရင်ဖန်တီးပြီးမှ တန်ဖိုး ရေးထည့်တယ်၊ service key အသစ် ဖန်တီးပြီး service persistence (T1543.003) ယူတာလည်း ရှိတယ်။ COM hijacking (T1546.015) အတွက် CLSID key အသစ် ဖန်တီးတာမှာလည်း သုံးတယ်။

**Defender view** — Sysmon Event ID 12 (Registry Create/Delete) မှာ Run, Services, CLSID လမ်းကြောင်းအောက်မှာ key အသစ် ပေါ်လာတာကို ကြည့်ပါ။ Security 4657/4663 audit နဲ့လည်း ဖမ်းနိုင်တယ်။

Defense — အရေးကြီး registry လမ်းကြောင်းတွေရဲ့ permission ကို တင်းကျပ်ပါ၊ Sysmon 12/13 ကို SIEM မှာ စောင့်ကြည့်ပြီး baseline နဲ့ နှိုင်းယှဉ်ပါ။
