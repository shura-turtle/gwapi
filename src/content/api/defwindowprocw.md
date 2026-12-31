---
name: DefWindowProcW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  ကိုယ်မကိုင်ချင်တဲ့ message တွေကို Windows ကိုယ်တိုင် ကိုင်ပေးအောင် လွှဲပေးတာ။ Window ပိတ်တာ၊ အရွယ်ပြောင်းတာ စတဲ့ ပုံမှန်အလုပ်တွေကို သူ လုပ်ပေးတယ်။
why_use: >-
  WndProc ထဲမှာ message တိုင်းကို ကိုယ်တိုင် ကိုင်စရာ မလိုဘူး။ <b>မသိတဲ့ message ဆို ဒီကောင်ဆီ ပို့လိုက်</b> — မပို့ရင် window က ပိတ်မရ၊ ရွေ့မရ ဖြစ်ကုန်မယ်။
related: [CreateWindowExW, RegisterClassExW, DispatchMessageW]
pitfalls:
  - "`WM_CLOSE` ကို ကိုယ်ကိုင်ပြီး DefWindowProcW မခေါ်ရင် window က မပိတ်ဘဲ ကျန်နေတတ်တယ်။ ပိတ်ချင်ရင် DestroyWindow ကိုယ်တိုင် ခေါ်ရတယ်။"
keywords: [default window proc, DefWindowProcA, WndProc, message ကိုင်]
last_updated: "2026-12-30"
---

## Prototype

```c
LRESULT DefWindowProcW(
  HWND   hWnd,
  UINT   Msg,
  WPARAM wParam,
  LPARAM lParam
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | Message ရတဲ့ window |
| Msg | <span class="sal sal-in">[in]</span> | UINT | Message အမျိုးအစား။ ဥပမာ `WM_CLOSE`၊ `WM_PAINT` |
| wParam | <span class="sal sal-in">[in]</span> | WPARAM | Message နဲ့ပါလာတဲ့ ပထမ data |
| lParam | <span class="sal sal-in">[in]</span> | LPARAM | Message နဲ့ပါလာတဲ့ ဒုတိယ data |






## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hWnd`** — window ရဲ့ handle။ ရတဲ့နေရာ: CreateWindowExW / FindWindowW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HWND` | Window တစ်ခုရဲ့ handle။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| `UINT` | 32-bit အပေါင်းကိန်း |
| `WPARAM` | Window message နဲ့ တွဲပါတဲ့ ပထမ အချက်အလက်ကိန်း။ အဓိပ္ပာယ်က message အမျိုးအစားပေါ် မူတည်တယ် |
| `LPARAM` | Window message နဲ့ တွဲပါတဲ့ ဒုတိယ အချက်အလက်ကိန်း/လိပ်စာ။ အဓိပ္ပာယ်က message ပေါ် မူတည်တယ် |
| `LRESULT` | Window procedure က ပြန်ပေးတဲ့ အဖြေကိန်း |
| **Callback** | ကိုယ်ရေးထားတဲ့ function ကို Windows က အချိန်တန်ရင် ပြန်ခေါ်ပေးတာ။ ကိုယ်က လိပ်စာပေးထား၊ Windows က ခေါ်တယ် |

## Return value

Message ပေါ်မူတည်တဲ့ ရလဒ် ပြန်ပေးတယ်။ WndProc က ဒီတန်ဖိုးကိုပဲ ဆက်ပြန်ပေးလိုက်ရုံပဲ။

## Example

```c
LRESULT CALLBACK WndProc(HWND hwnd, UINT msg,
                         WPARAM w, LPARAM l) {
    switch (msg) {
    case WM_DESTROY:
        PostQuitMessage(0);
        return 0;
    }
    return DefWindowProcW(hwnd, msg, w, l);
}
```
