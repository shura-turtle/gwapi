---
name: EnumFontsW
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Font family တစ်ခုထဲက font တွေကို တစ်ခုချင်း လှည့်ကြည့်တာ။ အဟောင်းပုံစံ API — အသစ်ရေးရင် `EnumFontFamiliesExW` ကို ပိုသုံးကြတယ်။
why_use: >-
  စက်ထဲမှာ ဘယ် font တွေ ရှိလဲ စာရင်းထုတ်ချင်ရင် သုံးတယ်။ Family နာမည် ပေးရင် အဲဒီ family ထဲကဟာတွေပဲ ရတယ်။
related: [EnumFontFamiliesExW, CreateFontW, GetDC, ReleaseDC]
pitfalls:
  - "Callback က သုညမဟုတ်တာ ပြန်ရင် ဆက်လှည့်တယ်၊ 0 ပြန်ရင် ရပ်တယ်။ Window callback တွေနဲ့ ပုံစံနည်းနည်း ကွဲတယ်။"
  - "`GetDC(NULL)` က ရတဲ့ DC ကို ပြီးရင် `ReleaseDC` နဲ့ ပြန်လွှတ်ရတယ်။"
keywords: [enum fonts, font စာရင်း, gdi, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
int EnumFontsW(
  HDC            hdc,
  LPCWSTR        lpLogfont,
  FONTENUMPROCW  lpProc,
  LPARAM         lParam
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | Device context ရဲ့ handle။ ပုံမှန်ဆို `GetDC(NULL)` က ရတာ |
| lpLogfont | <span class="sal sal-in">[in]</span> | LPCWSTR | Font family နာမည်။ `NULL` ဆို family တစ်ခုချင်းစီက font တစ်ခုစီ ရတယ် |
| lpProc | <span class="sal sal-in">[in]</span> | FONTENUMPROCW | Font တစ်ခုချင်းစီအတွက် ခေါ်ပေးမယ့် callback |
| lParam | <span class="sal sal-in">[in]</span> | LPARAM | Callback ဆီ ဆက်ပို့ပေးမယ့် ကိုယ့် data |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HDC` | Device context ရဲ့ handle။ ဘယ်မျက်နှာပြင်/ပစ္စည်းပေါ် ဆွဲမလဲဆိုတဲ့ ဆက်တင်တွေ စုထားတဲ့နေရာ |
| **Font family** | နာမည်တူ font အစု။ ဥပမာ Arial family ထဲမှာ ပုံမှန်၊ bold၊ italic တွေ ပါတယ် |
| `LOGFONTW` | Font တစ်ခုရဲ့ အချက်အလက် structure — နာမည် (`lfFaceName`)၊ အရွယ်၊ ပုံစံ စသဖြင့် |
| **Callback** | ကိုယ်ရေးထားတဲ့ function ကို Windows က ပြန်ခေါ်ပေးတာ။ ကိုယ်က လိပ်စာပေးထား၊ Windows က ခေါ်တယ် |

## Return value

Callback က နောက်ဆုံးပြန်ခဲ့တဲ့ တန်ဖိုး။ အောင်မြင်/ကျရှုံး ဆိုတဲ့ အဓိပ္ပာယ် မဟုတ်ဘူး။

## Example

```c
int CALLBACK Cb(const LOGFONTW *lf, const TEXTMETRICW *tm,
                DWORD type, LPARAM l) {
    wprintf(L"%s\n", lf->lfFaceName);
    return 1;   /* ဆက်လှည့် */
}
HDC hdc = GetDC(NULL);
EnumFontsW(hdc, NULL, Cb, 0);
ReleaseDC(NULL, hdc);
```

## Malicious usage

**Attacker view** — Font စာရင်းက စက်ကို fingerprint လုပ်ဖို့ သုံးနိုင်တယ် — ဘယ် font တွေ ရှိလဲဆိုတာက စက်အမျိုးအစား၊ ဘာသာစကား၊ sandbox ဟုတ်မဟုတ် ခန့်မှန်းစရာ ဖြစ်တယ် (MITRE T1082)။ ဒီ API က callback execution အတွက် လူသိများတယ် — attacker ထိန်းချုပ်ထားတဲ့ function pointer ကို API က ပြန်ခေါ်ပေးတဲ့ ပုံစံနဲ့ shellcode ပြေးစေတာ (T1055)၊ VX-API ရဲ့ `MpfSceVia*` မိသားစုက ဒီအယူအဆ ဥပမာပဲ။

**Defender view** — သီးသန့် Sysmon event မရှိဘူး။ EDR API monitoring မှာပဲ မြင်ရတယ် — font စာရင်း မလိုတဲ့ process က ခေါ်နေတာ၊ အထူးသဖြင့် callback က executable private memory ထဲ ညွှန်နေတာက သံသယဖြစ်စရာပဲ။

Defense — callback လိပ်စာက image-backed memory ထဲက ဟုတ်မဟုတ် စစ်တဲ့ EDR rule ထားပါ။
