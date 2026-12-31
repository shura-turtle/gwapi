---
name: EnumWindows
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Screen ပေါ်က top-level window အကုန်လုံးကို တစ်ခုချင်း လှည့်ကြည့်တာ။ Window တစ်ခုချင်းစီအတွက် ကိုယ့် callback function ကို ခေါ်ပေးတယ်။
why_use: >-
  Window စာရင်း အကုန်လိုချင်ရင်၊ title တစ်စိတ်တစ်ပိုင်းနဲ့ ရှာချင်ရင် သုံးတယ်။ <b>FindWindowW ထက် ပိုအားကောင်းတယ်</b>။
related: [FindWindowW, GetWindowTextW, IsWindow, GetClassNameW]
pitfalls:
  - "Callback က `TRUE` ပြန်ရင် ဆက်လှည့်တယ်၊ `FALSE` ပြန်ရင် ရပ်တယ်။ ပြောင်းပြန် မှတ်မိတတ်တယ်။"
  - "ဖျောက်ထားတဲ့ window တွေပါ ပါလာတယ်။ `IsWindowVisible` နဲ့ ထပ်စစ်ရတတ်တယ်။"
keywords: [enum windows, window စာရင်း, window အကုန်လှည့်, callback]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL EnumWindows(
  WNDENUMPROC lpEnumFunc,
  LPARAM      lParam
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpEnumFunc | <span class="sal sal-in">[in]</span> | WNDENUMPROC | Window တစ်ခုချင်းစီအတွက် ခေါ်ပေးမယ့် callback function |
| lParam | <span class="sal sal-in">[in]</span> | LPARAM | Callback ဆီ ဆက်ပို့ပေးမယ့် ကိုယ့် data |






## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPARAM` | Window message နဲ့ တွဲပါတဲ့ ဒုတိယ အချက်အလက်ကိန်း/လိပ်စာ။ အဓိပ္ပာယ်က message ပေါ် မူတည်တယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `HWND` | Window တစ်ခုရဲ့ handle။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| **Callback** | ကိုယ်ရေးထားတဲ့ function ကို Windows က အချိန်တန်ရင် ပြန်ခေါ်ပေးတာ။ ကိုယ်က လိပ်စာပေးထား၊ Windows က ခေါ်တယ် |

## Return value

အကုန်လှည့်ပြီးရင် သုညမဟုတ်တာ။ Callback က `FALSE` ပြန်ပြီး ရပ်လိုက်ရင်လည်း 0 ပြန်တတ်တယ် — error ဟုတ်မဟုတ် `GetLastError()` နဲ့ ခွဲရတယ်။

## Example

```c
BOOL CALLBACK Cb(HWND hwnd, LPARAM l) {
    WCHAR title[256];
    if (GetWindowTextW(hwnd, title, 256) > 0)
        wprintf(L"%p  %s\n", hwnd, title);
    return TRUE;   /* ဆက်လှည့် */
}
EnumWindows(Cb, 0);
```
