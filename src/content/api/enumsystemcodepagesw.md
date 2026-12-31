---
name: EnumSystemCodePagesW
dll: kernel32.dll
header: winnls.h
category: system-info
status: documented
min_windows: Windows 2000+
summary: >-
  စက်ထဲမှာ ရှိတဲ့ code page တွေ (စာလုံး encoding နံပါတ်တွေ) ကို တစ်ခုချင်း လှည့်ကြည့်တာ။ တစ်ခုချင်းစီအတွက် ကိုယ့် callback ကို ခေါ်ပေးတယ်။
why_use: >-
  ဘယ် encoding တွေ ထောက်ပံ့လဲ စာရင်းလိုချင်ရင်၊ setting UI မှာ ရွေးခိုင်းဖို့ သုံးတယ်။
related: [EnumUILanguagesW, EnumSystemLocalesEx, GetConsoleCP, SetConsoleOutputCP]
pitfalls:
  - "Callback ထဲ ရတာက နံပါတ် မဟုတ်ဘူး၊ `\"1252\"` လို စာသားအဖြစ် လာတာ။ နံပါတ်လိုရင် ကိုယ်တိုင် ပြောင်းရတယ်။"
  - "`CP_INSTALLED` က စက်ထဲ install လုပ်ထားတာတွေ၊ `CP_SUPPORTED` က Windows ထောက်ပံ့သမျှ အကုန်။ နှစ်ခု မတူဘူး။"
keywords: [enum code pages, encoding စာရင်း, CP_INSTALLED, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EnumSystemCodePagesW(
  CODEPAGE_ENUMPROCW lpCodePageEnumProc,
  DWORD              dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpCodePageEnumProc | <span class="sal sal-in">[in]</span> | CODEPAGE_ENUMPROCW | Code page တစ်ခုချင်းစီအတွက် ခေါ်ပေးမယ့် callback function |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `CP_INSTALLED` = install လုပ်ထားတာတွေ၊ `CP_SUPPORTED` = ထောက်ပံ့သမျှ အကုန် |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| **Code page** | စာလုံးတွေကို နံပါတ်နဲ့ ကိုယ်စားပြုတဲ့ ဇယား။ ဥပမာ 1252 က Western European၊ 932 က Japanese၊ 65001 က UTF-8 |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ Size၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| **Callback** | ကိုယ်ရေးထားတဲ့ function ကို Windows က အချိန်တန်ရင် ပြန်ခေါ်ပေးတာ။ ကိုယ်က လိပ်စာပေးထား၊ Windows က ခေါ်တယ် |

## Return value

အောင်မြင်ရင် သုညမဟုတ်တာ၊ ကျရှုံးရင် 0။ Callback က `FALSE` ပြန်ပြီး ရပ်လိုက်ရင်လည်း 0 ပြန်တတ်တယ်။

## Example

```c
BOOL CALLBACK Cb(LPWSTR cp) {
    wprintf(L"code page %s\n", cp);
    return TRUE;   /* ဆက်လှည့် */
}
EnumSystemCodePagesW(Cb, CP_INSTALLED);
```

## Malicious usage

**Attacker view** — Callback API တွေကို shellcode execution အတွက် အလွဲသုံးတတ်တယ် — API က attacker ထိန်းထားတဲ့ function pointer ကို ခေါ်ပေးတာကိုး (concept အနေနဲ့ VX-API ရဲ့ `MpfSceVia*` မိသားစုလို ပုံစံ)။ Code page စာရင်းက စက်ရဲ့ ဒေသ/ဘာသာစကား fingerprint ယူဖို့လည်း သုံးတယ် (MITRE ATT&CK T1055 / T1082)။

**Defender view** — ဒီ API အတွက် သီးသန့် Sysmon event မရှိဘူး။ EDR ရဲ့ API monitoring နဲ့ပဲ မြင်နိုင်တယ် — callback လိပ်စာက ပုံမှန် module ထဲမှာ မဟုတ်ဘဲ executable private memory ထဲ ညွှန်နေတာ၊ ပုံမှန်မဟုတ်တဲ့ process က system info enum တွေ အများကြီး ဆက်တိုက် ခေါ်တာမျိုးက သံသယဖြစ်စရာပဲ။

Defense — EDR မှာ callback လိပ်စာ executable private memory ထဲ ညွှန်နေတဲ့ enum API ခေါ်ဆိုမှုတွေကို alert ထားပါ။
