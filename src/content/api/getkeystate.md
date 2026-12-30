---
name: GetKeyState
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Key တစ်ခုရဲ့ အခြေအနေကို ကိုယ့် message queue အမြင်နဲ့ စစ်တာ။ GetAsyncKeyState နဲ့ ဆင်ပေမယ့် အချိန်ကိုက် မတူဘူး။
why_use: >-
  Message ကိုင်နေတုန်း 'အဲဒီ message လာတုန်းက Shift နှိပ်ထားသလား' သိချင်ရင် ဒါ သုံးရတယ်။ <b>Caps Lock လို toggle key</b> စစ်ဖို့လည်း ဒါပဲ။
related: [GetAsyncKeyState, TranslateMessage]
pitfalls:
  - "ဒါက လက်ရှိအချိန် မဟုတ်ဘူး — ကိုယ် ကိုင်နေတဲ့ message အချိန်က အခြေအနေ။ အခုအခြေအနေ လိုရင် GetAsyncKeyState သုံး။"
keywords: [key state, caps lock, toggle key, keyboard အခြေအနေ]
last_updated: "2026-12-30"
---

## Prototype

```c
SHORT GetKeyState(
  int nVirtKey
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| nVirtKey | int | Virtual-key code။ ဥပမာ `VK_SHIFT`၊ `VK_CAPITAL` (Caps Lock) |

## တန်ဖိုးများ

**[vKey (VK_*) တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/getkeystate/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အမြင့်ဆုံး bit (0x8000) တက်ရင် နှိပ်ထားတယ်။ အနိမ့်ဆုံး bit (0x0001) တက်ရင် toggle ဖွင့်ထားတယ် (Caps Lock လိုမျိုး)။

## Example

```c
BOOL capsOn = GetKeyState(VK_CAPITAL) & 0x0001;
BOOL shift  = GetKeyState(VK_SHIFT)   & 0x8000;
```


## တိုက်ခိုက်သူတွေ ဘယ်လိုသုံးလဲ (Malicious usage)

**Technique — Keylogging အထောက်အကူ / Input Capture (MITRE ATT&CK T1056.001)။** `GetKeyState` က message queue နဲ့ ဆက်စပ်ပြီး ခလုတ်အခြေအနေကို ပြန်ပေးလို့ keylogger တွေက Shift / Caps Lock အခြေအနေကို သိဖို့၊ ဒါမှမဟုတ် ရိုက်လိုက်တဲ့ စာလုံးက အကြီးလား အသေးလား ခွဲဖို့ အထောက်အကူအဖြစ် သုံးတတ်တယ်။ တစ်ခုတည်းနဲ့ keylogger အပြည့်အဝ မဖြစ်ပေမယ့် `GetAsyncKeyState` ဒါမှမဟုတ် keyboard hook နဲ့ တွဲသုံးရင် ခိုးထားတဲ့ စာသားကို တိတိကျကျ ပြန်တည်ဆောက်နိုင်တယ်။ Sandbox ထဲမှာ လူတကယ်ရိုက်နေသလား စစ်တဲ့ anti-analysis အတွက်လည်း သုံးနိုင်တယ်။

**Defender detection:** သီးသန့် event log မရှိလို့ EDR API telemetry မှာ key-state function တွေကို ဆက်တိုက်ခေါ်တဲ့ pattern ကို ကြည့်ရတယ်။ Hook တပ်တာ (Sysmon Event ID 7 မှာ DLL load အများကြီး) နဲ့ တွဲတွေ့ရရင် ပိုသံသယရှိရမယ်။

ကာကွယ်ရန် — EDR behavior detection နဲ့ MFA ကို တွဲသုံးပြီး password ကို ရိုက်ထည့်ရတဲ့ အကြိမ်ရေကို password manager နဲ့ လျှော့ထားပါ။
