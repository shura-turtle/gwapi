---
name: EnumFontFamiliesExW
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Charset နဲ့ family နာမည်အလိုက် စစ်ပြီး font တွေကို တစ်ခုချင်း လှည့်ကြည့်တာ။ Font စာရင်းထုတ်ဖို့ လက်ရှိ ပုံမှန်သုံးတဲ့ API။
why_use: >-
  Font picker လို UI ဆောက်ချင်ရင်၊ မြန်မာ font ရှိမရှိ စစ်ချင်ရင် သုံးတယ်။ `EnumFontsW` ထက် စစ်ထုတ်လို့ ပိုကောင်းတယ်။
related: [EnumFontsW, CreateFontW, GetDC, ReleaseDC]
pitfalls:
  - "`lfFaceName` ကို အလွတ်ထားရင် family အကုန်ရတယ်။ `lfCharSet` ကို `DEFAULT_CHARSET` ထားရင် charset အကုန်က ရတယ် — နာမည်ထပ်တွေ ပါနိုင်တယ်။"
  - "`dwFlags` က အမြဲ 0 ပဲ ပေးရတယ်။ တခြားတန်ဖိုး မရှိဘူး။"
keywords: [enum font families, font စာရင်း, charset, gdi, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
int EnumFontFamiliesExW(
  HDC            hdc,
  LPLOGFONTW     lpLogfont,
  FONTENUMPROCW  lpProc,
  LPARAM         lParam,
  DWORD          dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | Device context ရဲ့ handle။ ပုံမှန်ဆို `GetDC(NULL)` က ရတာ |
| lpLogfont | <span class="sal sal-in">[in]</span> | LPLOGFONTW | စစ်ထုတ်ဖို့ `LOGFONTW` — `lfFaceName` နဲ့ `lfCharSet` ကိုပဲ အဓိက ကြည့်တယ် |
| lpProc | <span class="sal sal-in">[in]</span> | FONTENUMPROCW | Font တစ်ခုချင်းစီအတွက် ခေါ်ပေးမယ့် callback |
| lParam | <span class="sal sal-in">[in]</span> | LPARAM | Callback ဆီ ဆက်ပို့ပေးမယ့် ကိုယ့် data |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | အမြဲ 0 ပဲ ပေးရတယ် |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HDC` | Device context ရဲ့ handle။ ဘယ်မျက်နှာပြင်/ပစ္စည်းပေါ် ဆွဲမလဲဆိုတဲ့ ဆက်တင်တွေ စုထားတဲ့နေရာ |
| `LOGFONTW` | Font တစ်ခုရဲ့ အချက်အလက် structure — နာမည် (`lfFaceName`)၊ charset (`lfCharSet`) စသဖြင့် |
| **Charset** | Font က ထောက်ပံ့တဲ့ စာလုံးအစု။ ဥပမာ ANSI၊ Symbol စသဖြင့် |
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
LOGFONTW lf = {0};
lf.lfCharSet = DEFAULT_CHARSET;   /* charset အကုန် */
HDC hdc = GetDC(NULL);
EnumFontFamiliesExW(hdc, &lf, Cb, 0, 0);
ReleaseDC(NULL, hdc);
```

## Malicious usage

**Attacker view** — Font စာရင်းက စက်ကို fingerprint လုပ်ဖို့ သုံးနိုင်တယ် — ဘယ် font တွေ ရှိလဲဆိုတာက စက်အမျိုးအစား၊ ဘာသာစကား၊ sandbox ဟုတ်မဟုတ် ခန့်မှန်းစရာ ဖြစ်တယ် (MITRE T1082)။ Callback API ဖြစ်လို့ attacker ထိန်းချုပ်ထားတဲ့ function pointer ကို API က ပြန်ခေါ်ပေးတဲ့ ပုံစံနဲ့ shellcode execution အတွက်လည်း အလွဲသုံးနိုင်တယ် (T1055) — VX-API ရဲ့ `MpfSceVia*` မိသားစုက ဒီအယူအဆ ဥပမာပဲ။

**Defender view** — သီးသန့် Sysmon event မရှိဘူး။ EDR API monitoring မှာပဲ မြင်ရတယ် — font စာရင်း မလိုတဲ့ process က ခေါ်နေတာ၊ အထူးသဖြင့် callback က executable private memory ထဲ ညွှန်နေတာက သံသယဖြစ်စရာပဲ။

Defense — callback လိပ်စာက image-backed memory ထဲက ဟုတ်မဟုတ် စစ်တဲ့ EDR rule ထားပါ။
