---
name: EnumCalendarInfoExW
dll: kernel32.dll
header: winnls.h
category: system-info
status: documented
min_windows: Windows Vista+
summary: >-
  Locale တစ်ခုအတွက် ရနိုင်တဲ့ ပြက္ခဒိန် အချက်အလက်တွေ (ပြက္ခဒိန် နာမည်တွေ၊ ရက်စွဲ format တွေ) ကို တစ်ခုချင်း လှည့်ကြည့်တာ။ တစ်ခုချင်းစီအတွက် ကိုယ့် callback ကို ခေါ်ပေးတယ်။
why_use: >-
  App မှာ ပြက္ခဒိန် ရွေးခိုင်းဖို့၊ locale တစ်ခုရဲ့ ရက်စွဲ format တွေ စာရင်းလိုချင်ရင် သုံးတယ်။
related: [EnumSystemLocalesEx, EnumUILanguagesW, GetLocalTime]
pitfalls:
  - "`Calendar` ကို `ENUM_ALL_CALENDARS` ပေးရင် ပြက္ခဒိန် အကုန်လုံးရဲ့ အချက်အလက် လာတယ်။ တစ်ခုတည်း လိုရင် `CAL_GREGORIAN` လို သတ်မှတ်ပေးရတယ်။"
  - "`lpLocaleName` ကို `NULL` ပေးရင် လက်ရှိ user ရဲ့ locale ကို သုံးတယ်။"
keywords: [enum calendar info, ပြက္ခဒိန် စာရင်း, CAL_GREGORIAN, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EnumCalendarInfoExW(
  CALINFO_ENUMPROCEXW pCalInfoEnumProcEx,
  LPCWSTR             lpLocaleName,
  CALID               Calendar,
  CALTYPE             CalType,
  LPARAM              lParam
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| pCalInfoEnumProcEx | <span class="sal sal-in">[in]</span> | CALINFO_ENUMPROCEXW | အချက်အလက်တစ်ခုချင်းစီအတွက် ခေါ်ပေးမယ့် callback function |
| lpLocaleName | <span class="sal sal-in">[in]</span> | LPCWSTR | Locale နာမည် (`en-US` လို)။ `NULL` ဆို လက်ရှိ user ရဲ့ locale |
| Calendar | <span class="sal sal-in">[in]</span> | CALID | ပြက္ခဒိန် ID။ `CAL_GREGORIAN`၊ `ENUM_ALL_CALENDARS` စသဖြင့် |
| CalType | <span class="sal sal-in">[in]</span> | CALTYPE | ဘာ အချက်အလက် လိုချင်လဲ — `CAL_SCALNAME` = ပြက္ခဒိန် နာမည်၊ `CAL_SLONGDATE` = ရက်စွဲ format အရှည် |
| lParam | <span class="sal sal-in">[in]</span> | LPARAM | Callback ဆီ ဆက်ပို့ပေးမယ့် ကိုယ့် data |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| **Locale** | ဘာသာစကား + နိုင်ငံ အတွဲ (`en-US`၊ `my-MM`)။ ရက်စွဲ/နံပါတ် format တွေကို ဆုံးဖြတ်တယ် |
| `CALID` | ပြက္ခဒိန်ကို ပြတဲ့ နံပါတ် ID။ Gregorian က 1 |
| `LPARAM` | Callback ဆီ ဆက်ပို့တဲ့ ကိုယ့် data ကိန်း/လိပ်စာ။ အဓိပ္ပာယ်ကို ကိုယ်ပဲ သတ်မှတ်တယ် |
| **Callback** | ကိုယ်ရေးထားတဲ့ function ကို Windows က အချိန်တန်ရင် ပြန်ခေါ်ပေးတာ။ ကိုယ်က လိပ်စာပေးထား၊ Windows က ခေါ်တယ် |

## Return value

အောင်မြင်ရင် သုညမဟုတ်တာ၊ ကျရှုံးရင် 0။ Callback က `FALSE` ပြန်ပြီး ရပ်လိုက်ရင်လည်း 0 ပြန်တတ်တယ်။

## Example

```c
BOOL CALLBACK Cb(LPWSTR info, CALID cal, LPWSTR reserved, LPARAM l) {
    wprintf(L"calendar %u: %s\n", cal, info);
    return TRUE;   /* ဆက်လှည့် */
}
EnumCalendarInfoExW(Cb, L"en-US", ENUM_ALL_CALENDARS,
                    CAL_SCALNAME, 0);
```

## Malicious usage

**Attacker view** — Callback API တွေကို shellcode execution အတွက် အလွဲသုံးတတ်တယ် — API က attacker ထိန်းထားတဲ့ function pointer ကို ခေါ်ပေးတာကိုး (concept အနေနဲ့ VX-API ရဲ့ `MpfSceVia*` မိသားစုလို ပုံစံ)။ ပြက္ခဒိန်/locale အချက်အလက်က စက်ရဲ့ ဒေသ fingerprint ယူဖို့လည်း သုံးတယ် (MITRE ATT&CK T1055 / T1082)။

**Defender view** — ဒီ API အတွက် သီးသန့် Sysmon event မရှိဘူး။ EDR ရဲ့ API monitoring နဲ့ပဲ မြင်နိုင်တယ် — callback လိပ်စာက ပုံမှန် module ထဲမှာ မဟုတ်ဘဲ executable private memory ထဲ ညွှန်နေတာ၊ ပုံမှန်မဟုတ်တဲ့ process က system info enum တွေ အများကြီး ဆက်တိုက် ခေါ်တာမျိုးက သံသယဖြစ်စရာပဲ။

Defense — EDR မှာ callback လိပ်စာ executable private memory ထဲ ညွှန်နေတဲ့ enum API ခေါ်ဆိုမှုတွေကို alert ထားပါ။
