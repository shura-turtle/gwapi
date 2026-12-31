---
name: SetWindowsHookExW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Windows ရဲ့ message / keyboard / mouse လမ်းကြောင်းထဲ ကြားဝင်ဖမ်းတာ (hook)။ ဥပမာ key နှိပ်သမျှကို အရင် မြင်ရအောင် လုပ်လို့ရတယ်။
why_use: >-
  Global hotkey၊ keylogger စမ်းတာ၊ window message စောင့်ကြည့်တာတွေမှာ သုံးတယ်။ <b>အားအကောင်းဆုံးနဲ့ အန္တရာယ်အများဆုံး</b> UI API တွေထဲက တစ်ခုပဲ။
related: [CallNextHookEx, UnhookWindowsHookEx, GetAsyncKeyState]
pitfalls:
  - "Global hook (`dwThreadId` = 0) ဆိုရင် callback က <b>DLL ထဲမှာ ရှိရတယ်</b>၊ ပြီးတော့ target process နဲ့ <b>bitness တူရတယ်</b> (64-bit DLL က 32-bit program ထဲ မဝင်ဘူး)။"
  - "Callback နှေးရင် Windows က hook ကို တိတ်တိတ်လေး ဖြုတ်ပစ်တတ်တယ်။ Callback ထဲမှာ အလုပ်အများကြီး မလုပ်နဲ့။"
keywords: [hook, SetWindowsHookExA, keyboard hook, WH_KEYBOARD_LL, ကြားဝင်ဖမ်း]
last_updated: "2026-12-30"
---

## Prototype

```c
HHOOK SetWindowsHookExW(
  int       idHook,
  HOOKPROC  lpfn,
  HINSTANCE hmod,
  DWORD     dwThreadId
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| idHook | <span class="sal sal-in">[in]</span> | int | Hook အမျိုးအစား။ `WH_KEYBOARD_LL` = keyboard အကုန်၊ `WH_MOUSE_LL` = mouse အကုန်၊ `WH_GETMESSAGE` = message |
| lpfn | <span class="sal sal-in">[in]</span> | HOOKPROC | ကြားဝင်ခေါ်ခံရမယ့် callback function |
| hmod | <span class="sal sal-in">[in]</span> | HINSTANCE | Callback ပါတဲ့ DLL ရဲ့ handle။ `WH_KEYBOARD_LL` လို low-level hook ဆိုရင် ကိုယ့် exe handle နဲ့ ရတယ် |
| dwThreadId | <span class="sal sal-in">[in]</span> | DWORD | ဘယ် thread ကို hook မလဲ။ 0 = system အကုန် (global) |

## Values

**[idHook (WH_*), Callback ရဲ့ nCode Values →](/gwapi/api/setwindowshookexw/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hmod`** — DLL/module ရဲ့ handle။ ရတဲ့နေရာ: LoadLibraryW / GetModuleHandleW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| `HINSTANCE` | Program/DLL ရဲ့ handle — HMODULE နဲ့ အတူတူပဲ |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| **Callback** | ကိုယ်ရေးထားတဲ့ function ကို Windows က အချိန်တန်ရင် ပြန်ခေါ်ပေးတာ။ ကိုယ်က လိပ်စာပေးထား၊ Windows က ခေါ်တယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် hook handle၊ ကျရင် `NULL`။ Bitness မတူတာ၊ DLL မရှိတာ အဖြစ်များတယ်။

## Example

```c
HHOOK hook = SetWindowsHookExW(WH_KEYBOARD_LL, KbProc,
                               GetModuleHandleW(NULL), 0);
if (!hook) return 1;
/* message loop run နေမှ hook အလုပ်လုပ်တယ် */
```


## Malicious usage

**Attacker view** — **Technique — Keylogging / Input Capture (MITRE ATT&CK T1056.001) နဲ့ DLL injection (T1055.001)။** `SetWindowsHookExW` က global hook တပ်နိုင်လို့ တိုက်ခိုက်သူတွေအတွက် အလွန်အသုံးဝင်တယ်။ Keyboard hook (WH_KEYBOARD / WH_KEYBOARD_LL) တပ်ထားရင် user ရိုက်သမျှ ခလုတ်ကို မြင်ရလို့ password တွေ ခိုးနိုင်တယ်။ Global hook အများစုက hook DLL ကို တခြား process တွေထဲ အလိုအလျောက် inject လုပ်ပေးတာမို့ code injection လမ်းကြောင်းလည်း ဖြစ်တယ် — ဒါကြောင့် banking trojan တွေက browser ထဲ ဝင်ဖို့ ဒီနည်းကို သုံးခဲ့ကြတယ်။

**Defender view** — Sysmon Event ID 7 (ImageLoad) မှာ မသိတဲ့ DLL တစ်ခု process အများကြီးထဲ တပြိုင်နက် load ဖြစ်နေရင် global hook အချက်ပြပါ။ EDR API telemetry မှာ `SetWindowsHookExW` ကို global scope နဲ့ ခေါ်တဲ့ process ကိုလည်း ကြည့်နိုင်တယ်။

Defense — EDR နဲ့ global hook တပ်မှုကို စောင့်ကြည့်ပြီး password manager နဲ့ MFA သုံးကာ keylogger ခိုးသွားရင်တောင် အကောင့် မပါအောင် ကာကွယ်ပါ။
