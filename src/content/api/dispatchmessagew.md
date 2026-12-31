---
name: DispatchMessageW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  ရလာတဲ့ message ကို သက်ဆိုင်ရာ window ရဲ့ WndProc ဆီ ပို့ပေးတာ။ ဒီအဆင့်ရောက်မှ ကိုယ့် WndProc code က တကယ် run တယ်။
why_use: >-
  Message loop ရဲ့ နောက်ဆုံးအဆင့်။ <b>GetMessageW က ယူ၊ TranslateMessage က ပြောင်း၊ ဒီကောင်က ပို့</b> — ဒါမပါရင် WndProc က ဘယ်တော့မှ အခေါ်မခံရဘူး။
related: [GetMessageW, TranslateMessage, DefWindowProcW]
pitfalls:
  - "`WM_TIMER` နဲ့ `WM_QUIT` လို message တချို့က WndProc ဆီ မရောက်ဘူး။ Timer callback သုံးထားရင် ဒီ API ကပဲ callback ကို ခေါ်ပေးတယ်။"
keywords: [dispatch message, DispatchMessageA, WndProc ပို့, message loop]
last_updated: "2026-12-30"
---

## Prototype

```c
LRESULT DispatchMessageW(
  const MSG *lpMsg
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpMsg | <span class="sal sal-in">[in]</span> | const MSG * | ပို့ရမယ့် message (GetMessageW က ရလာတာ) |




## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LRESULT` | Window procedure က ပြန်ပေးတဲ့ အဖြေကိန်း |

## Return value

WndProc က ပြန်ပေးတဲ့ တန်ဖိုးပဲ။ ပုံမှန် စစ်စရာ မလိုဘူး။

## Example

```c
while (GetMessageW(&msg, NULL, 0, 0) > 0) {
    TranslateMessage(&msg);
    DispatchMessageW(&msg);   /* WndProc ကို ခေါ်ပေးတယ် */
}
```
