---
name: EnumThreadWindows
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Thread တစ်ခုနဲ့ ဆက်စပ်နေတဲ့ child မဟုတ်တဲ့ window တွေကို တစ်ခုချင်း လှည့်ကြည့်တာ။
why_use: >-
  Process တစ်ခုရဲ့ main window ကို ရှာချင်ရင် အသုံးဝင်တယ် — အဲဒီ process ရဲ့ thread ID ကနေ window ကို ပြန်လိုက်တာ။
related: [EnumWindows, EnumChildWindows, GetWindowThreadProcessId, GetWindowTextW, IsWindow]
pitfalls:
  - "Child window တွေ မပါဘူး။ အဲဒါတွေလိုရင် `EnumChildWindows` ထပ်ခေါ်ရတယ်။"
  - "Thread မှာ window မရှိရင်၊ ဒါမှမဟုတ် ID မှားရင် `FALSE` ပြန်တယ်။"
keywords: [enum thread windows, thread window, main window ရှာ, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EnumThreadWindows(
  DWORD       dwThreadId,
  WNDENUMPROC lpfn,
  LPARAM      lParam
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwThreadId | <span class="sal sal-in">[in]</span> | DWORD | ကြည့်ချင်တဲ့ thread ရဲ့ ID နံပါတ် |
| lpfn | <span class="sal sal-in">[in]</span> | WNDENUMPROC | Window တစ်ခုချင်းစီအတွက် ခေါ်ပေးမယ့် callback |
| lParam | <span class="sal sal-in">[in]</span> | LPARAM | Callback ဆီ ဆက်ပို့ပေးမယ့် ကိုယ့် data |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| **Thread** | Process တစ်ခုထဲမှာ အလုပ်လုပ်နေတဲ့ လမ်းကြောင်းတစ်ခု။ Window တွေကို thread တစ်ခုခုက ပိုင်တယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ ID တွေ၊ flag တွေမှာ သုံးတတ်တယ် |
| `HWND` | Window တစ်ခုရဲ့ handle။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| **Callback** | ကိုယ်ရေးထားတဲ့ function ကို Windows က ပြန်ခေါ်ပေးတာ။ ကိုယ်က လိပ်စာပေးထား၊ Windows က ခေါ်တယ် |

## Return value

အောင်မြင်ရင် သုညမဟုတ်တာ။ Thread မှာ window မရှိရင်၊ ID မှားရင်၊ ဒါမှမဟုတ် callback က `FALSE` ပြန်ရင် 0။

## Example

```c
BOOL CALLBACK Cb(HWND hwnd, LPARAM l) {
    WCHAR title[256];
    if (GetWindowTextW(hwnd, title, 256) > 0)
        wprintf(L"%p  %s\n", hwnd, title);
    return TRUE;   /* ဆက်လှည့် */
}
EnumThreadWindows(GetCurrentThreadId(), Cb, 0);
```

## Malicious usage

**Attacker view** — ပစ်မှတ် process ရဲ့ thread ကနေ သူ့ window ကို လိုက်ရှာပြီး ဘယ် app ဖွင့်ထားလဲ အတည်ပြုတဲ့ window discovery အဖြစ် သုံးတယ် (MITRE T1010)။ Callback API ဖြစ်လို့ attacker ထိန်းချုပ်ထားတဲ့ function pointer ကို API က ပြန်ခေါ်ပေးတဲ့ ပုံစံနဲ့ shellcode execution အတွက်လည်း အလွဲသုံးနိုင်တယ် (T1055) — VX-API ရဲ့ `MpfSceVia*` မိသားစုက ဒီအယူအဆ ဥပမာပဲ။

**Defender view** — သီးသန့် Sysmon event မရှိဘူး။ EDR API monitoring မှာပဲ မြင်ရတယ် — တခြား process ရဲ့ thread window တွေကို အကြောင်းမရှိ လှည့်ကြည့်နေတာ၊ callback က executable private memory ထဲ ညွှန်နေတာက သံသယဖြစ်စရာပဲ။

Defense — callback လိပ်စာက image-backed memory ထဲက ဟုတ်မဟုတ် စစ်တဲ့ EDR rule ထားပါ။
