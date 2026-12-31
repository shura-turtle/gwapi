---
name: EnumChildWindows
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Window တစ်ခုရဲ့ အောက်က child window အကုန်လုံး (မြေးအထိပါ) ကို တစ်ခုချင်း လှည့်ကြည့်တာ။
why_use: >-
  App တစ်ခုထဲက button၊ edit box လို control တွေကို ရှာချင်ရင်၊ UI ကို အပြင်ကနေ စစ်ချင်ရင် သုံးတယ်။
related: [EnumWindows, EnumThreadWindows, GetClassNameW, GetWindowTextW, IsWindow]
pitfalls:
  - "`hWndParent` ကို `NULL` ပေးရင် desktop window ကို သုံးတယ် — `EnumWindows` နဲ့ အတူတူပဲ ဖြစ်သွားတယ်။"
  - "လှည့်နေတုန်း အသစ်ပေါ်လာတဲ့ child တွေ ပါချင်မှ ပါမယ်၊ ပျောက်သွားတာတွေလည်း ပါနိုင်တယ်။"
keywords: [enum child windows, child window စာရင်း, control ရှာ, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EnumChildWindows(
  HWND        hWndParent,
  WNDENUMPROC lpEnumFunc,
  LPARAM      lParam
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWndParent | <span class="sal sal-in">[in]</span> | HWND | မိဘ window ရဲ့ handle။ `NULL` ဆို desktop window |
| lpEnumFunc | <span class="sal sal-in">[in]</span> | WNDENUMPROC | Child window တစ်ခုချင်းစီအတွက် ခေါ်ပေးမယ့် callback |
| lParam | <span class="sal sal-in">[in]</span> | LPARAM | Callback ဆီ ဆက်ပို့ပေးမယ့် ကိုယ့် data |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| **Child window** | တခြား window တစ်ခုရဲ့ အထဲမှာ နေတဲ့ window။ Button၊ edit box တို့လို control တွေက child တွေပဲ |
| `HWND` | Window တစ်ခုရဲ့ handle။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Callback** | ကိုယ်ရေးထားတဲ့ function ကို Windows က ပြန်ခေါ်ပေးတာ။ ကိုယ်က လိပ်စာပေးထား၊ Windows က ခေါ်တယ် |

## Return value

အောင်မြင်ရင် သုညမဟုတ်တာ။ ကျရှုံးရင်၊ callback က `FALSE` ပြန်ရင်၊ ဒါမှမဟုတ် child လုံးဝမရှိရင် 0 ပြန်တတ်တယ်။

## Example

```c
BOOL CALLBACK Cb(HWND hwnd, LPARAM l) {
    WCHAR cls[128];
    GetClassNameW(hwnd, cls, 128);
    wprintf(L"%p  %s\n", hwnd, cls);   /* Button, Edit, ... */
    return TRUE;   /* ဆက်လှည့် */
}
EnumChildWindows(hwndMain, Cb, 0);
```

## Malicious usage

**Attacker view** — ပစ်မှတ် app ရဲ့ control တွေကို လှည့်ကြည့်ပြီး ဘယ်နေရာမှာ ဘာရှိလဲ မြေပုံဆွဲတဲ့ window discovery အဖြစ် သုံးတယ် (MITRE T1010)။ Callback API ဖြစ်လို့ attacker ထိန်းချုပ်ထားတဲ့ function pointer ကို API က ပြန်ခေါ်ပေးတဲ့ ပုံစံနဲ့ shellcode execution အတွက်လည်း အလွဲသုံးနိုင်တယ် (T1055) — VX-API ရဲ့ `MpfSceVia*` မိသားစုက ဒီအယူအဆ ဥပမာပဲ။

**Defender view** — သီးသန့် Sysmon event မရှိဘူး။ EDR API monitoring မှာပဲ မြင်ရတယ် — ကိုယ်နဲ့မဆိုင်တဲ့ app ရဲ့ child window တွေ လှည့်ကြည့်နေတာ၊ callback က executable private memory ထဲ ညွှန်နေတာက သံသယဖြစ်စရာပဲ။

Defense — callback လိပ်စာက image-backed memory ထဲက ဟုတ်မဟုတ် စစ်တဲ့ EDR rule ထားပါ။
