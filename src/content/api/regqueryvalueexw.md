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

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | ဖွင့်ထားတဲ့ key ရဲ့ handle |
| lpValueName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | Value နာမည်။ NULL/"" ဆိုရင် default value |
| lpReserved | <span class="sal sal-reserved">[reserved]</span> | NULL ပဲပေး |
| lpType | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | အမျိုးအစား ပြန်ပြောတယ် — `REG_SZ`, `REG_DWORD`, `REG_BINARY` |
| lpData | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | Data ထည့်မယ့် buffer။ NULL ဆိုရင် size ပဲ မေးတာ |
| lpcbData | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | Buffer အရွယ်အစား ဝင်၊ တကယ်လိုတဲ့/ရေးတဲ့ အရွယ်အစား ထွက် |

## Values

**[samDesired (KEY_*), hKey (HKEY_*), Value အမျိုးအစား, ulOptions / dwOptions, lpdwDisposition Values →](/gwapi/api/regqueryvalueexw/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPDWORD` | DWORD variable ရဲ့ လိပ်စာ — API က အဖြေကိန်းကို အဲဒီနေရာမှာ ရေးပေးဖို့ |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `HKEY` | Registry key (folder လိုဟာ) ရဲ့ handle။ ပိတ်ရင် RegCloseKey (CloseHandle မဟုတ်) |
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


## Malicious usage

**Attacker view** — Registry ကနေ အချက်အလက် ရှာဖွေတာ (Discovery) နဲ့ credential ရှာတာမှာ သုံးတယ်။ သဘောတရားအရ တိုက်ခိုက်သူက registry ထဲမှာ သိမ်းထားတဲ့ password တွေ (T1552.002 Credentials in Registry — ဥပမာ autologon password, VNC password) ကို ဒီ API နဲ့ ဖတ်ယူတယ်၊ စက်ရဲ့ အချက်အလက် (တပ်ထားတဲ့ software, security tool ရှိမရှိ — T1518) ကိုလည်း ရှာကြည့်တယ်။ Malware က သူ့ configuration ကို registry ထဲ ဝှက်သိမ်းပြီး ပြန်ဖတ်တာလည်း များတယ်။

**Defender view** — တိုက်ရိုက် log မရှိသလောက် နည်းတယ်။ Sysmon မှာ registry ဖတ်တာကို မမှတ်ဘူး၊ EDR API telemetry နဲ့မှ မြင်ရတယ်။ Autologon/SAM လို အရေးကြီး key တွေကို Security 4663 audit နဲ့ စောင့်ကြည့်နိုင်တယ်။

Defense — password ကို registry ထဲမှာ plaintext ဘယ်တော့မှ မသိမ်းပါနဲ့၊ autologon ပိတ်ထားပါ၊ credential တွေကို Windows Credential Manager / vault ထဲမှာ သိမ်းပါ။
