---
name: EnumDesktopWindows
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Desktop တစ်ခုပေါ်က top-level window အကုန်လုံးကို တစ်ခုချင်း လှည့်ကြည့်တာ။ `EnumWindows` နဲ့ တူပေမယ့် desktop ရွေးလို့ရတယ်။
why_use: >-
  ကိုယ်မနေတဲ့ desktop ပေါ်က window တွေပါ ကြည့်ချင်ရင်၊ desktop အလိုက် window စာရင်း ခွဲချင်ရင် သုံးတယ်။
related: [EnumWindows, EnumDesktopsW, OpenDesktopW, GetWindowTextW, GetDesktopWindow]
pitfalls:
  - "`hDesktop` ကို `NULL` ပေးရင် လက်ရှိ desktop ကို သုံးတယ် — `EnumWindows` နဲ့ အတူတူပဲ ဖြစ်သွားတယ်။"
  - "ဖျောက်ထားတဲ့ window တွေပါ ပါလာတယ်။ `IsWindowVisible` နဲ့ ထပ်စစ်ရတတ်တယ်။"
keywords: [enum desktop windows, desktop window စာရင်း, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EnumDesktopWindows(
  HDESK       hDesktop,
  WNDENUMPROC lpfn,
  LPARAM      lParam
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hDesktop | <span class="sal sal-in">[in]</span> | HDESK | ကြည့်ချင်တဲ့ desktop ရဲ့ handle။ `NULL` ဆို လက်ရှိ desktop |
| lpfn | <span class="sal sal-in">[in]</span> | WNDENUMPROC | Window တစ်ခုချင်းစီအတွက် ခေါ်ပေးမယ့် callback |
| lParam | <span class="sal sal-in">[in]</span> | LPARAM | Callback ဆီ ဆက်ပို့ပေးမယ့် ကိုယ့် data |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HDESK` | Desktop တစ်ခုရဲ့ handle။ `OpenDesktopW` ကနေ ရတတ်တယ် |
| `HWND` | Window တစ်ခုရဲ့ handle။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| **Top-level window** | တခြား window ထဲမှာ မပါဘဲ desktop ပေါ် တိုက်ရိုက်တင်ထားတဲ့ window |
| **Callback** | ကိုယ်ရေးထားတဲ့ function ကို Windows က ပြန်ခေါ်ပေးတာ။ ကိုယ်က လိပ်စာပေးထား၊ Windows က ခေါ်တယ် |

## Return value

အောင်မြင်ရင် သုညမဟုတ်တာ၊ ကျရှုံးရင် ဒါမှမဟုတ် callback က `FALSE` ပြန်ပြီး ရပ်လိုက်ရင် 0။

## Example

```c
BOOL CALLBACK Cb(HWND hwnd, LPARAM l) {
    WCHAR title[256];
    if (GetWindowTextW(hwnd, title, 256) > 0)
        wprintf(L"%p  %s\n", hwnd, title);
    return TRUE;   /* ဆက်လှည့် */
}
EnumDesktopWindows(NULL, Cb, 0);   /* လက်ရှိ desktop */
```

## Malicious usage

**Attacker view** — Window title တွေ လှည့်ကြည့်ပြီး ဘယ် app တွေ ဖွင့်ထားလဲ၊ ပစ်မှတ် app ရှိမရှိ ရှာတဲ့ window discovery အဖြစ် သုံးတယ် (MITRE T1010)။ Callback API ဖြစ်လို့ attacker ထိန်းချုပ်ထားတဲ့ function pointer ကို API က ပြန်ခေါ်ပေးတဲ့ ပုံစံနဲ့ shellcode execution အတွက်လည်း အလွဲသုံးနိုင်တယ် (T1055) — VX-API ရဲ့ `MpfSceVia*` မိသားစုက ဒီအယူအဆ ဥပမာပဲ။

**Defender view** — သီးသန့် Sysmon event မရှိဘူး။ EDR API monitoring မှာပဲ မြင်ရတယ် — ပုံမှန် GUI အလုပ်မရှိတဲ့ process က window တွေ လှည့်ကြည့်နေတာ၊ callback က executable private memory ထဲ ညွှန်နေတာက သံသယဖြစ်စရာပဲ။

Defense — callback လိပ်စာက image-backed memory ထဲက ဟုတ်မဟုတ် စစ်တဲ့ EDR rule ထားပါ။
