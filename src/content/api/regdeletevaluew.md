---
name: RegDeleteValueW
dll: advapi32.dll
header: winreg.h
category: registry
status: documented
min_windows: Windows XP+
summary: >-
  Key ထဲက value တစ်ခုကိုပဲ ဖျက်တာ။ Key ကျန်တယ်။
why_use: >-
  Setting တစ်ခုပဲ ဖျက်ဖို့။ ဥပမာ Run key က startup entry ဖြုတ်တာ။
related: [RegSetValueExW, RegDeleteKeyW]
pitfalls:
  - "Value မရှိရင် ERROR_FILE_NOT_FOUND ပြန်တယ် — ဖျက်ပြီးသားလို့ သတ်မှတ်ချင်ရင် ဒီ error ကို လျစ်လျူရှုထားရတယ်။"
keywords: [registry, value ဖျက်, delete]
last_updated: "2026-12-30"
---

## Prototype

```c
LSTATUS RegDeleteValueW(
  HKEY    hKey,
  LPCWSTR lpValueName
);
```

## Parameter များ

| Parameter | အဓိပ္ပာယ် |
|---|---|
| hKey | KEY_WRITE နဲ့ ဖွင့်ထားတဲ့ လက်မှတ်နံပါတ် (handle) |
| lpValueName | ဖျက်မယ့် value နာမည် |

## တန်ဖိုးများ

**[samDesired (KEY_*), hKey (HKEY_*), Value အမျိုးအစား, ulOptions / dwOptions, lpdwDisposition တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/regdeletevaluew/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `HKEY` | Registry key (folder လိုဟာ) ရဲ့ လက်မှတ်နံပါတ်။ ပိတ်ရင် RegCloseKey (CloseHandle မဟုတ်) |

## Return value

`ERROR_SUCCESS` ဒါမှမဟုတ် error code။

## Example

```c
RegDeleteValueW(h, L"MyApp");
```


## တိုက်ခိုက်သူတွေ ဘယ်လိုသုံးလဲ (Malicious usage)

Defense Evasion / Indicator Removal (T1070) နဲ့ ဆက်စပ်တယ်။ သဘောတရားအရ တိုက်ခိုက်သူက သူ့ Run key persistence တန်ဖိုးကို အလုပ်ပြီးရင် ဒီ API နဲ့ ဖျက်ပြီး အထောက်အထား ဖျောက်တယ်၊ ဒါမှမဟုတ် လုံခြုံရေး setting တွေ (ဥပမာ firewall/antivirus ဆိုင်ရာ တန်ဖိုးတွေ) ကို ဖျက်ပြီး ကာကွယ်မှုကို အားနည်းစေတယ် (T1562.001 Impair Defenses)။

စစ်ဆေးရန် — Sysmon Event ID 12 (Registry Delete) မှာ Run key / လုံခြုံရေးဆိုင်ရာ key အောက်က တန်ဖိုး ဖျက်တာကို ကြည့်ပါ။ Security 4657 audit မှာလည်း ဖျက်မှုတွေ ပေါ်နိုင်တယ်။

ကာကွယ်ရန် — အရေးကြီး registry လမ်းကြောင်းတွေကို tamper protection နဲ့ ကာကွယ်ပါ၊ ဖျက်မှုတွေကို alert လုပ်ပါ၊ admin အကောင့် ကန့်သတ်ပါ။
