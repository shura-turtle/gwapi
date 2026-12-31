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

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | KEY_WRITE နဲ့ ဖွင့်ထားတဲ့ handle |
| lpValueName | <span class="sal sal-in">[in]</span> | Value နာမည် |
| Reserved | <span class="sal sal-reserved">[reserved]</span> | 0 |
| dwType | <span class="sal sal-in">[in]</span> | `REG_SZ` စာလုံး၊ `REG_DWORD` နံပါတ်၊ `REG_EXPAND_SZ` %PATH% လို expand ရတဲ့ စာလုံး၊ `REG_BINARY` |
| lpData | <span class="sal sal-in">[in]</span> | ရေးမယ့် data |
| cbData | <span class="sal sal-in">[in]</span> | Data အရွယ်အစား (bytes) |

## Values

**[samDesired (KEY_*), hKey (HKEY_*), Value အမျိုးအစား, ulOptions / dwOptions, lpdwDisposition Values →](/gwapi/api/regsetvalueexw/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `HKEY` | Registry key (folder လိုဟာ) ရဲ့ handle။ ပိတ်ရင် RegCloseKey (CloseHandle မဟုတ်) |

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


## Malicious usage

**Attacker view** — Registry Run Key Persistence (T1547.001 Registry Run Keys / Startup Folder) ရဲ့ အဓိက API ဖြစ်တယ်။ သဘောတရားအရ တိုက်ခိုက်သူက `Run` / `RunOnce` key အောက်မှာ သူ့ malware လမ်းကြောင်းကို ဒီ API နဲ့ ရေးထည့်လိုက်ရင် user logon ဝင်တိုင်း malware ပြန် run တယ်။ Service binPath ပြောင်းတာ (T1543.003)၊ Image File Execution Options debugger ထည့်တာ (T1546.012) လို တခြား registry persistence တွေမှာလည်း ဒီ API ပဲ သုံးတယ်။

**Defender view** — Sysmon Event ID 13 (Registry Value Set) မှာ Run/RunOnce/Winlogon/Services key တွေ ပြောင်းတာကို စောင့်ကြည့်ပါ။ Security 4657 (Registry Value Modified) audit ဖွင့်ထားရင်လည်း မှတ်ပေးတယ်။

Defense — Autoruns လို tool နဲ့ startup နေရာတွေကို ပုံမှန် စစ်ပါ၊ Run key ပြောင်းလဲမှုကို alert လုပ်ပါ၊ ပုံမှန် user ကို HKLM အောက် ရေးခွင့် မပေးပါနဲ့။
