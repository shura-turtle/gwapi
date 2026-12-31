---
name: TranslateMessage
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Keyboard နှိပ်တဲ့ message ကို စာလုံးအဖြစ် ပြောင်းပေးတာ။ ဥပမာ Shift+A နှိပ်ရင် 'A' ဆိုတဲ့ စာလုံး message (`WM_CHAR`) ထပ်ထွက်လာအောင် လုပ်ပေးတယ်။
why_use: >-
  Key နှိပ်တာပဲ သိချင်ရင် မလိုဘူး၊ ဒါပေမယ့် <b>စာရိုက်တာ ဖမ်းချင်ရင်</b> message loop ထဲမှာ ဒီအဆင့် ပါရတယ်။ မပါရင် textbox တွေမှာ စာမဝင်ဘူး။
related: [GetMessageW, DispatchMessageW, PeekMessageW]
pitfalls:
  - "DispatchMessageW မခေါ်ခင် အရင် ခေါ်ရတယ်။ အစီအစဉ် ပြောင်းပြန်ဖြစ်ရင် `WM_CHAR` မရဘူး။"
keywords: [translate message, WM_CHAR, keyboard, စာလုံးပြောင်း]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL TranslateMessage(
  const MSG *lpMsg
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpMsg | <span class="sal sal-in">[in]</span> | const MSG * | GetMessageW / PeekMessageW က ရလာတဲ့ message |




## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

စာလုံး message ထုတ်ပေးလိုက်ရင် သုညမဟုတ်တာ၊ မဟုတ်ရင် 0။ ပုံမှန်အားဖြင့် return ကို စစ်စရာ မလိုဘူး။

## Example

```c
while (GetMessageW(&msg, NULL, 0, 0) > 0) {
    TranslateMessage(&msg);   /* WM_KEYDOWN -> WM_CHAR */
    DispatchMessageW(&msg);
}
```
