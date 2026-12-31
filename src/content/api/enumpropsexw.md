---
name: EnumPropsExW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Window တစ်ခုမှာ ကပ်ထားတဲ့ property တွေ (နာမည် + handle အတွဲတွေ) ကို တစ်ခုချင်း လှည့်ကြည့်တာ။ တစ်ခုချင်းစီအတွက် ကိုယ့် callback ကို ခေါ်ပေးတယ်။
why_use: >-
  Window မှာ `SetPropW` နဲ့ ကပ်ထားတဲ့ data တွေ ဘာရှိလဲ စစ်ချင်ရင်၊ debug လုပ်ရင် သုံးတယ်။
related: [EnumWindows, IsWindow, GetClassNameW, GetWindowTextW]
pitfalls:
  - "Property မရှိရင် -1 ပြန်တယ်။ ဒါကို error လို့ မှားထင်တတ်တယ်။"
  - "Callback က `TRUE` ပြန်ရင် ဆက်လှည့်တယ်၊ `FALSE` ပြန်ရင် ရပ်တယ်။"
keywords: [enum props, window property စာရင်း, SetProp, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
int EnumPropsExW(
  HWND            hWnd,
  PROPENUMPROCEXW lpEnumFunc,
  LPARAM          lParam
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | Property ကြည့်မယ့် window ရဲ့ handle |
| lpEnumFunc | <span class="sal sal-in">[in]</span> | PROPENUMPROCEXW | Property တစ်ခုချင်းစီအတွက် ခေါ်ပေးမယ့် callback function |
| lParam | <span class="sal sal-in">[in]</span> | LPARAM | Callback ဆီ ဆက်ပို့ပေးမယ့် ကိုယ့် data |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HWND` | Window တစ်ခုရဲ့ handle။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| **Window property** | Window မှာ နာမည်နဲ့ ကပ်ထားတဲ့ data handle။ `SetPropW` နဲ့ ကပ်၊ `GetPropW` နဲ့ ပြန်ယူတယ် |
| `LPARAM` | Callback ဆီ ဆက်ပို့တဲ့ ကိုယ့် data ကိန်း/လိပ်စာ။ အဓိပ္ပာယ်ကို ကိုယ်ပဲ သတ်မှတ်တယ် |
| **Callback** | ကိုယ်ရေးထားတဲ့ function ကို Windows က အချိန်တန်ရင် ပြန်ခေါ်ပေးတာ။ ကိုယ်က လိပ်စာပေးထား၊ Windows က ခေါ်တယ် |

## Return value

Callback က နောက်ဆုံး ပြန်ခဲ့တဲ့ တန်ဖိုး။ Window မှာ property လုံးဝ မရှိရင် -1 ပြန်တယ်။

## Example

```c
BOOL CALLBACK Cb(HWND hwnd, LPWSTR name, HANDLE data, ULONG_PTR l) {
    wprintf(L"%s = %p\n", name, data);
    return TRUE;   /* ဆက်လှည့် */
}
EnumPropsExW(hwnd, Cb, 0);
```

## Malicious usage

**Attacker view** — Callback API တွေကို shellcode execution အတွက် အလွဲသုံးတတ်တယ် — API က attacker ထိန်းထားတဲ့ function pointer ကို ခေါ်ပေးတာကိုး (concept အနေနဲ့ VX-API ရဲ့ `MpfSceVia*` မိသားစုလို ပုံစံ)။ Window property စာရင်းက တခြား program တွေ window မှာ ကပ်ထားတဲ့ data ကို စူးစမ်းဖို့လည်း သုံးနိုင်တယ် (MITRE ATT&CK T1055 / T1082)။

**Defender view** — ဒီ API အတွက် သီးသန့် Sysmon event မရှိဘူး။ EDR ရဲ့ API monitoring နဲ့ပဲ မြင်နိုင်တယ် — callback လိပ်စာက ပုံမှန် module ထဲမှာ မဟုတ်ဘဲ executable private memory ထဲ ညွှန်နေတာ၊ ပုံမှန်မဟုတ်တဲ့ process က window property တွေ လိုက်လှည့်ကြည့်တာမျိုးက သံသယဖြစ်စရာပဲ။

Defense — EDR မှာ callback လိပ်စာ executable private memory ထဲ ညွှန်နေတဲ့ enum API ခေါ်ဆိုမှုတွေကို alert ထားပါ။
