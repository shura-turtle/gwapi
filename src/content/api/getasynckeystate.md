---
name: GetAsyncKeyState
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Keyboard key တစ်ခု အခု နှိပ်ထားသလား ချက်ချင်း စစ်တာ။ ကိုယ့် window focus ရှိရှိ မရှိရှိ အလုပ်လုပ်တယ်။
why_use: >-
  Game နဲ့ hotkey စစ်တဲ့နေရာမှာ သုံးတယ်။ <b>Message မစောင့်ဘဲ အခုအခြေအနေ</b> ကို တိုက်ရိုက်မေးတာ။
related: [GetKeyState, SetWindowsHookExW]
pitfalls:
  - "Return ရဲ့ <b>အမြင့်ဆုံး bit (0x8000)</b> က အဓိက — ဒါပါရင် အခု နှိပ်ထားတယ်။ `== 1` လို့ စစ်တာ အမှားအများဆုံးပဲ။"
  - "Keylogger လို သုံးရင် antivirus က သံသယဖြစ်တတ်တယ်။"
keywords: [async key state, key နှိပ်ထားလား, keyboard စစ်, VK_]
last_updated: "2026-12-30"
---

## Prototype

```c
SHORT GetAsyncKeyState(
  int vKey
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| vKey | int | Virtual-key code။ ဥပမာ `VK_SPACE`၊ `VK_SHIFT`၊ `'A'` |

## တန်ဖိုးများ

**[vKey (VK_*) တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/getasynckeystate/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |

## Return value

အမြင့်ဆုံး bit တက်နေရင် (0x8000) အခု နှိပ်ထားတယ်။ အနိမ့်ဆုံး bit က အရင်ခေါ်ပြီးနောက် နှိပ်ခဲ့ဖူးလား ဆိုတာပဲ — မယုံရဘူး။

## Example

```c
if (GetAsyncKeyState(VK_SPACE) & 0x8000) {
    /* Space အခု နှိပ်ထားတယ် */
}
```


## တိုက်ခိုက်သူတွေ ဘယ်လိုသုံးလဲ (Malicious usage)

**Technique — Keylogging / Input Capture (MITRE ATT&CK T1056.001)။** `GetAsyncKeyState` က ခလုတ်တစ်ခု အခု နှိပ်ထားသလား ဆိုတာကို ချက်ချင်း မေးနိုင်လို့ keylogger အရိုးရှင်းဆုံးတွေက ဒါကို loop ထဲမှာ ခလုတ်အားလုံးအတွက် ဆက်တိုက် poll လုပ်ပြီး ရိုက်သမျှကို မှတ်ထားတတ်တယ်။ Hook မတပ်ရလို့ code တိုပြီး DLL injection လည်း မလိုဘူး။ အားနည်းချက်က CPU သုံးစွဲမှု မြင့်တတ်ပြီး ခလုတ်အမြန်ရိုက်ရင် လွတ်သွားနိုင်တာပါ။ Game cheat တွေလည်း ဒါကို သုံးတတ်လို့ ဒီ API တစ်ခုတည်းက malware သက်သေ မဟုတ်ဘူး။

**Defender detection:** သီးသန့် Windows event log မရှိဘူး။ EDR API telemetry မှာ `GetAsyncKeyState` ကို အကြိမ်ရေအများကြီး ဆက်တိုက်ခေါ်နေတဲ့ process ကို ကြည့်ရတယ်။ CPU သုံးစွဲမှု ပုံမှန်မဟုတ်ဘဲ မြင့်နေပြီး network connection လည်း ရှိနေရင် တွဲသံသယရှိရမယ်။

ကာကွယ်ရန် — EDR behavior detection ကို ဖွင့်ထားပြီး MFA နဲ့ password manager သုံးကာ ခိုးခံရတဲ့ password တစ်ခုတည်းနဲ့ အကောင့်မပါအောင် လုပ်ထားပါ။
