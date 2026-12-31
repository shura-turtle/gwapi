---
name: EnumUILanguagesW
dll: kernel32.dll
header: winnls.h
category: system-info
status: documented
min_windows: Windows Vista+
summary: >-
  Windows UI အတွက် ရနိုင်တဲ့ ဘာသာစကားတွေ (MUI language pack တွေ) ကို တစ်ခုချင်း လှည့်ကြည့်တာ။ တစ်ခုချင်းစီအတွက် ကိုယ့် callback ကို ခေါ်ပေးတယ်။
why_use: >-
  App ရဲ့ language ရွေးတဲ့ setting မှာ စက်ထဲ ရှိတဲ့ UI ဘာသာစကားတွေ ပြချင်ရင် သုံးတယ်။
related: [EnumSystemLocalesEx, EnumSystemCodePagesW, EnumCalendarInfoExW]
pitfalls:
  - "`MUI_LANGUAGE_ID` ဆိုရင် callback ထဲ `\"0409\"` လို hex စာသား လာတယ်၊ `MUI_LANGUAGE_NAME` ဆိုရင် `\"en-US\"` လို နာမည် လာတယ်။ Flag ပေါ် မူတည်ပြီး ပုံစံ ကွာတယ်။"
  - "Callback က `TRUE` ပြန်ရင် ဆက်လှည့်တယ်၊ `FALSE` ပြန်ရင် ရပ်တယ်။"
keywords: [enum ui languages, MUI ဘာသာစကား စာရင်း, language pack, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EnumUILanguagesW(
  UILANGUAGE_ENUMPROCW lpUILanguageEnumProc,
  DWORD                dwFlags,
  LONG_PTR             lParam
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpUILanguageEnumProc | <span class="sal sal-in">[in]</span> | UILANGUAGE_ENUMPROCW | ဘာသာစကားတစ်ခုချင်းစီအတွက် ခေါ်ပေးမယ့် callback function |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `MUI_LANGUAGE_ID` = hex ID စာသား၊ `MUI_LANGUAGE_NAME` = `en-US` လို နာမည် |
| lParam | <span class="sal sal-in">[in]</span> | LONG_PTR | Callback ဆီ ဆက်ပို့ပေးမယ့် ကိုယ့် data |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| **MUI** | Multilingual User Interface — Windows UI စာသားတွေကို ဘာသာစကား အမျိုးမျိုး ပြောင်းပြတဲ့ စနစ် |
| **Locale name** | `en-US`၊ `my-MM` လို ဘာသာစကား + နိုင်ငံ ကုဒ်။ ခေတ်သစ် Windows က ID နံပါတ်ထက် ဒါကို ပိုသုံးတယ် |
| **Callback** | ကိုယ်ရေးထားတဲ့ function ကို Windows က အချိန်တန်ရင် ပြန်ခေါ်ပေးတာ။ ကိုယ်က လိပ်စာပေးထား၊ Windows က ခေါ်တယ် |

## Return value

အောင်မြင်ရင် သုညမဟုတ်တာ၊ ကျရှုံးရင် 0။ Callback က `FALSE` ပြန်ပြီး ရပ်လိုက်ရင်လည်း 0 ပြန်တတ်တယ်။

## Example

```c
BOOL CALLBACK Cb(LPWSTR lang, LONG_PTR l) {
    wprintf(L"UI language %s\n", lang);
    return TRUE;   /* ဆက်လှည့် */
}
EnumUILanguagesW(Cb, MUI_LANGUAGE_NAME, 0);
```

## Malicious usage

**Attacker view** — Callback API တွေကို shellcode execution အတွက် အလွဲသုံးတတ်တယ် — API က attacker ထိန်းထားတဲ့ function pointer ကို ခေါ်ပေးတာကိုး (concept အနေနဲ့ VX-API ရဲ့ `MpfSceVia*` မိသားစုလို ပုံစံ)။ UI ဘာသာစကား စာရင်းက စက်ပိုင်ရှင်ရဲ့ နိုင်ငံ/ဒေသ fingerprint ယူပြီး ပစ်မှတ် ရွေးဖို့လည်း သုံးတယ် (MITRE ATT&CK T1055 / T1082)။

**Defender view** — ဒီ API အတွက် သီးသန့် Sysmon event မရှိဘူး။ EDR ရဲ့ API monitoring နဲ့ပဲ မြင်နိုင်တယ် — callback လိပ်စာက ပုံမှန် module ထဲမှာ မဟုတ်ဘဲ executable private memory ထဲ ညွှန်နေတာ၊ ပုံမှန်မဟုတ်တဲ့ process က system info enum တွေ အများကြီး ဆက်တိုက် ခေါ်တာမျိုးက သံသယဖြစ်စရာပဲ။

Defense — EDR မှာ callback လိပ်စာ executable private memory ထဲ ညွှန်နေတဲ့ enum API ခေါ်ဆိုမှုတွေကို alert ထားပါ။
