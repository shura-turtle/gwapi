---
name: RegOpenKeyExW
dll: advapi32.dll
header: winreg.h
category: registry
status: documented
min_windows: Windows XP+
summary: >-
  Registry key တစ်ခုကို ဖွင့်ပြီး handle ယူတာ။ Registry ဆိုတာ Windows ရဲ့ setting သိမ်းတဲ့ database ကြီး။
why_use: >-
  Program setting တွေ ဖတ်ဖို့/ရေးဖို့ အရင်ဆုံး key ဖွင့်ရတယ်။ ဥပမာ Run key မှာ startup program တွေ စစ်တာ။
related: [RegQueryValueExW, RegCreateKeyExW, RegCloseKey]
pitfalls:
  - "32-bit program က 64-bit registry ကြည့်ချင်ရင် KEY_WOW64_64KEY ထည့်ရတယ် — မထည့်ရင် WOW6432Node အောက်ကို လွှဲခံရတယ်။"
keywords: [registry, key ဖွင့်, reg]
last_updated: "2026-12-30"
---

## Prototype

```c
LSTATUS RegOpenKeyExW(
  HKEY    hKey,
  LPCWSTR lpSubKey,
  DWORD   ulOptions,
  REGSAM  samDesired,
  PHKEY   phkResult
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | အစ key — `HKEY_LOCAL_MACHINE`, `HKEY_CURRENT_USER` စသည်၊ ဒါမှမဟုတ် ဖွင့်ထားပြီးသား handle |
| lpSubKey | <span class="sal sal-in">[in]</span> | အောက်က လမ်းကြောင်း — ဥပမာ `L"Software\\Microsoft\\Windows\\CurrentVersion\\Run"` |
| ulOptions | <span class="sal sal-in">[in]</span> | ပုံမှန် 0 |
| samDesired | <span class="sal sal-in">[in]</span> | ဘာလုပ်ခွင့်တောင်းလဲ — `KEY_READ`, `KEY_WRITE`, `KEY_ALL_ACCESS` |
| phkResult | <span class="sal sal-out">[out]</span> | ဖွင့်ရတဲ့ handle ကို ဒီထဲ ထည့်ပေးတယ် |

## Values

**[samDesired (KEY_*), hKey (HKEY_*), Value အမျိုးအစား, ulOptions / dwOptions, lpdwDisposition Values →](/gwapi/api/regopenkeyexw/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `HKEY` | Registry key (folder လိုဟာ) ရဲ့ handle။ ပိတ်ရင် RegCloseKey (CloseHandle မဟုတ်) |
| **Access rights** | လက်မှတ် (handle) ယူတဲ့အချိန်မှာ တောင်းတဲ့ လုပ်ခွင့်တွေ။ တောင်းထားတာထက် ပိုလုပ်လို့ မရဘူး။ လိုတာပဲ တောင်းရင် အောင်မြင်ဖို့ ပိုများတယ် |

## Return value

အောင်မြင်ရင် `ERROR_SUCCESS` (0)။ ကျရင် error code တိုက်ရိုက်ပြန်တယ် — GetLastError() မဟုတ်ဘူး။ Key မရှိရင် `ERROR_FILE_NOT_FOUND` (2)။

## Example

```c
HKEY h;
LSTATUS s = RegOpenKeyExW(HKEY_CURRENT_USER,
    L"Software\\MyApp", 0, KEY_READ, &h);
if (s != ERROR_SUCCESS) { printf("fail: %ld\n", s); return 1; }
/* ... RegQueryValueExW ... */
RegCloseKey(h);
```


## Malicious usage

**Attacker view** — Registry Persistence နဲ့ Credential Access chain တွေရဲ့ ပြင်ဆင်အဆင့်ဖြစ်တယ်။ သဘောတရားအရ တိုက်ခိုက်သူက Run key / service key ကို ဒီ API နဲ့ အရင်ဖွင့်ပြီးမှ တန်ဖိုး ရေးတာ/ဖတ်တာ ဆက်လုပ်တယ် (T1547.001)။ SAM/SECURITY hive ကနေ credential ခိုးဖို့ ကြိုးပမ်းတာ (T1003.002 Security Account Manager) မှာလည်း registry ဖွင့်တဲ့ အဆင့် ပါတယ်။

**Defender view** — ဒီ API တစ်ခုတည်းက ပုံမှန် program တွေလည်း အများကြီး သုံးတာမို့ သူ့ချည်း သံသယထားလို့ မရဘူး။ Sysmon 12/13 (key create/value set) နဲ့ SAM hive ကို ဖွင့်တဲ့ process တွေကို တွဲကြည့်ပါ။ Security 4663 (Object Access) audit ဖွင့်ထားရင် အရေးကြီး key ဖွင့်တာတွေ မှတ်ပေးတယ်။

Defense — SAM/SECURITY hive ကို SYSTEM ပဲ ဖတ်နိုင်အောင် ထားပါ၊ admin အကောင့် ကန့်သတ်ပါ၊ registry ပြောင်းလဲမှုတွေကို Sysmon နဲ့ စောင့်ကြည့်ပါ။
