---
name: PostQuitMessage
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  'Program ပိတ်တော့' ဆိုတဲ့ `WM_QUIT` message ကို ကိုယ့် thread ရဲ့ queue ထဲ ထည့်ပေးတာ။ Message loop က ဒါကိုရရင် ရပ်သွားတယ်။
why_use: >-
  Main window ပိတ်သွားရင် program လည်း ပိတ်ရမယ်။ <b>`WM_DESTROY` ထဲမှာ ဒါကို ခေါ်တာ</b> ပုံမှန် ပုံစံပဲ — မခေါ်ရင် window ပျောက်သွားပေမယ့် program က နောက်ကွယ်မှာ ဆက် run နေမယ်။
related: [GetMessageW, DestroyWindow, DefWindowProcW]
pitfalls:
  - "ဒါက ကိုယ့် thread ကိုပဲ ပို့တာ။ တခြား program ကို ပိတ်ချင်ရင် သူ့ window ဆီ `WM_CLOSE` ပို့ရတယ်။"
keywords: [quit message, WM_QUIT, program ပိတ်, exit]
last_updated: "2026-12-30"
---

## Prototype

```c
void PostQuitMessage(
  int nExitCode
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| nExitCode | int | Program ရဲ့ exit code။ ပုံမှန် 0။ GetMessageW loop အပြီး `msg.wParam` မှာ ပြန်ရတယ် |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### nExitCode

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `0` | `0x0` | ပုံမှန် ထွက်တယ် (WM_QUIT ရဲ့ wParam ဖြစ်သွားတယ်) |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |

## Return value

Return မရှိဘူး (void)။

## Example

```c
case WM_DESTROY:
    PostQuitMessage(0);   /* loop ကို ရပ်ခိုင်း */
    return 0;
```
