---
name: EnumSystemLocalesEx
dll: kernel32.dll
header: winnls.h
category: system-info
status: documented
min_windows: Windows Vista+
summary: >-
  Windows ထောက်ပံ့တဲ့ locale တွေ (`en-US`၊ `my-MM` လို ဘာသာစကား + နိုင်ငံ အတွဲတွေ) ကို တစ်ခုချင်း လှည့်ကြည့်တာ။ တစ်ခုချင်းစီအတွက် ကိုယ့် callback ကို ခေါ်ပေးတယ်။
why_use: >-
  App မှာ locale ရွေးခိုင်းတဲ့ စာရင်း ဆောက်ချင်ရင်၊ ရက်စွဲ/နံပါတ် format စမ်းချင်ရင် သုံးတယ်။
related: [EnumUILanguagesW, EnumCalendarInfoExW, EnumSystemCodePagesW]
pitfalls:
  - "`lpReserved` ကို `NULL` ပဲ ပေးရတယ်။ တခြား တန်ဖိုး ပေးရင် ကျရှုံးတယ်။"
  - "`LOCALE_ALL` ပေးရင် စာရင်း အရမ်းရှည်တယ်။ လိုတာပဲ ရွေးတဲ့ flag (`LOCALE_WINDOWS` စသဖြင့်) သုံးတာ ပိုကောင်းတယ်။"
keywords: [enum locales, locale စာရင်း, en-US my-MM, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EnumSystemLocalesEx(
  LOCALE_ENUMPROCEX lpLocaleEnumProcEx,
  DWORD             dwFlags,
  LPARAM            lParam,
  LPVOID            lpReserved
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpLocaleEnumProcEx | <span class="sal sal-in">[in]</span> | LOCALE_ENUMPROCEX | Locale တစ်ခုချင်းစီအတွက် ခေါ်ပေးမယ့် callback function |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `LOCALE_ALL` = အကုန်၊ `LOCALE_WINDOWS` = Windows locale တွေ၊ `LOCALE_SUPPLEMENTAL` = ထပ်ဆောင်း locale တွေ |
| lParam | <span class="sal sal-in">[in]</span> | LPARAM | Callback ဆီ ဆက်ပို့ပေးမယ့် ကိုယ့် data |
| lpReserved | <span class="sal sal-in">[in]</span> | LPVOID | အနာဂတ်အတွက် သီးသန့်ထားတာ။ `NULL` ပဲ ပေးရတယ် |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| **Locale** | ဘာသာစကား + နိုင်ငံ အတွဲ။ ရက်စွဲ၊ နံပါတ်၊ ပိုက်ဆံ format တွေကို ဒါက ဆုံးဖြတ်တယ်။ ဥပမာ `my-MM` က မြန်မာ (မြန်မာနိုင်ငံ) |
| `LPARAM` | Callback ဆီ ဆက်ပို့တဲ့ ကိုယ့် data ကိန်း/လိပ်စာ။ အဓိပ္ပာယ်ကို ကိုယ်ပဲ သတ်မှတ်တယ် |
| **Callback** | ကိုယ်ရေးထားတဲ့ function ကို Windows က အချိန်တန်ရင် ပြန်ခေါ်ပေးတာ။ ကိုယ်က လိပ်စာပေးထား၊ Windows က ခေါ်တယ် |

## Return value

အောင်မြင်ရင် သုညမဟုတ်တာ၊ ကျရှုံးရင် 0။ Callback က `FALSE` ပြန်ပြီး ရပ်လိုက်ရင်လည်း 0 ပြန်တတ်တယ်။

## Example

```c
BOOL CALLBACK Cb(LPWSTR locale, DWORD flags, LPARAM l) {
    wprintf(L"%s\n", locale);
    return TRUE;   /* ဆက်လှည့် */
}
EnumSystemLocalesEx(Cb, LOCALE_WINDOWS, 0, NULL);
```

## Malicious usage

**Attacker view** — Callback API တွေကို shellcode execution အတွက် အလွဲသုံးတတ်တယ် — API က attacker ထိန်းထားတဲ့ function pointer ကို ခေါ်ပေးတာကိုး (concept အနေနဲ့ VX-API ရဲ့ `MpfSceVia*` မိသားစုလို ပုံစံ)။ Locale စာရင်းက စက်ပိုင်ရှင်ရဲ့ နိုင်ငံ/ဒေသ fingerprint ယူပြီး ပစ်မှတ် ရွေးဖို့၊ sandbox စစ်ဖို့လည်း သုံးတယ် (MITRE ATT&CK T1055 / T1082 / T1614)။

**Defender view** — ဒီ API အတွက် သီးသန့် Sysmon event မရှိဘူး။ EDR ရဲ့ API monitoring နဲ့ပဲ မြင်နိုင်တယ် — callback လိပ်စာက ပုံမှန် module ထဲမှာ မဟုတ်ဘဲ executable private memory ထဲ ညွှန်နေတာ၊ ပုံမှန်မဟုတ်တဲ့ process က system info enum တွေ အများကြီး ဆက်တိုက် ခေါ်တာမျိုးက သံသယဖြစ်စရာပဲ။

Defense — EDR မှာ callback လိပ်စာ executable private memory ထဲ ညွှန်နေတဲ့ enum API ခေါ်ဆိုမှုတွေကို alert ထားပါ။
