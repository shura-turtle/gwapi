---
name: CallNextHookEx
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Hook callback ထဲမှာ 'ကျွန်တော် ကြည့်ပြီးပြီ၊ နောက်တစ်ယောက်ဆီ ဆက်ပို့ပါ' လို့ ပြောတာ။
why_use: >-
  Hook chain ထဲမှာ ကိုယ်တစ်ယောက်တည်း မဟုတ်ဘူး။ <b>ဒါကို မခေါ်ရင် တခြား program တွေရဲ့ hook တွေ ကျိုးကုန်မယ်</b> — အထူးသဖြင့် `nCode < 0` ဆိုရင် မဖြစ်မနေ ခေါ်ရတယ်။
related: [SetWindowsHookExW, UnhookWindowsHookEx]
pitfalls:
  - "`nCode < 0` ဆိုရင် ကိုယ်ဘာမှ မလုပ်ဘဲ ဒါကိုပဲ ချက်ချင်း ခေါ်ပြီး ပြန်ရတယ်။ ဒါက စည်းကမ်းပဲ။"
keywords: [call next hook, hook chain, နောက် hook ပို့]
last_updated: "2026-12-30"
---

## Prototype

```c
LRESULT CallNextHookEx(
  HHOOK  hhk,
  int    nCode,
  WPARAM wParam,
  LPARAM lParam
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hhk | <span class="sal sal-in">[in]</span> | HHOOK | ကိုယ့် hook handle (လက်တွေ့မှာ `NULL` ပေးလည်း ရတယ်) |
| nCode | <span class="sal sal-in">[in]</span> | int | Callback ကို ရလာတဲ့ nCode အတိုင်း ဆက်ပို့ |
| wParam / lParam | <span class="sal sal-in">[in]</span> | WPARAM / LPARAM | Callback ကို ရလာတဲ့အတိုင်း ဆက်ပို့ |

## Values

**[idHook (WH_*), Callback ရဲ့ nCode Values →](/gwapi/api/callnexthookex/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hhk`** — ပစ္စည်း ရဲ့ handle။ ရတဲ့နေရာ: သက်ဆိုင်ရာ create/open API။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| `WPARAM` | Window message နဲ့ တွဲပါတဲ့ ပထမ အချက်အလက်ကိန်း။ အဓိပ္ပာယ်က message အမျိုးအစားပေါ် မူတည်တယ် |
| `LPARAM` | Window message နဲ့ တွဲပါတဲ့ ဒုတိယ အချက်အလက်ကိန်း/လိပ်စာ။ အဓိပ္ပာယ်က message ပေါ် မူတည်တယ် |
| `LRESULT` | Window procedure က ပြန်ပေးတဲ့ အဖြေကိန်း |
| **Callback** | ကိုယ်ရေးထားတဲ့ function ကို Windows က အချိန်တန်ရင် ပြန်ခေါ်ပေးတာ။ ကိုယ်က လိပ်စာပေးထား၊ Windows က ခေါ်တယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

နောက် hook က ပြန်ပေးတဲ့ တန်ဖိုး။ Callback က ဒါကိုပဲ ဆက်ပြန်ပေးရတယ်။

## Example

```c
LRESULT CALLBACK KbProc(int code, WPARAM w, LPARAM l) {
    if (code >= 0 && w == WM_KEYDOWN) {
        /* key နှိပ်တာ မြင်ပြီ */
    }
    return CallNextHookEx(NULL, code, w, l);
}
```
