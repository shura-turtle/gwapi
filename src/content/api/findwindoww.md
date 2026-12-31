---
name: FindWindowW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Class နာမည် ဒါမှမဟုတ် title နဲ့ ရှာပြီး window handle ယူတာ။ တခြား program ရဲ့ window ကို ရှာချင်ရင် ဒါက စမှတ်ပဲ။
why_use: >-
  Notepad ဖွင့်ထားလား စစ်ချင်တာ၊ game window ကို ရှာတာမျိုးမှာ သုံးတယ်။ <b>HWND မသိသေးရင် ဒါနဲ့ အရင်ရှာ</b> ရတယ်။
related: [GetWindowTextW, GetForegroundWindow, EnumWindows, IsWindow]
pitfalls:
  - "Title တစ်လုံးမကျန် တူမှ ရတယ်။ Title ပြောင်းတတ်တဲ့ program တွေမှာ class နာမည်နဲ့ ရှာတာ ပိုစိတ်ချရတယ်။"
  - "Window အများကြီး တူနေရင် ဘယ်ဟာပြန်ရမလဲ မသေချာဘူး။ အကုန်လိုချင်ရင် EnumWindows သုံး။"
keywords: [find window, FindWindowA, window ရှာ, HWND ရှာ]
last_updated: "2026-12-30"
---

## Prototype

```c
HWND FindWindowW(
  LPCWSTR lpClassName,
  LPCWSTR lpWindowName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpClassName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Class နာမည်။ မသိရင် `NULL` ထား |
| lpWindowName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Title စာသား အတိအကျ။ မသိရင် `NULL` ထား |






## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `HWND` | Window တစ်ခုရဲ့ handle။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

တွေ့ရင် HWND၊ မတွေ့ရင် `NULL`။

## Example

```c
HWND h = FindWindowW(L"Notepad", NULL);
if (h) printf("Notepad ဖွင့်ထားတယ်\n");
```
