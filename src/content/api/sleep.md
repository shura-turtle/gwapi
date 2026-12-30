---
name: Sleep
dll: kernel32.dll
header: synchapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  လက်ရှိ thread ကို သတ်မှတ်ထားတဲ့ millisecond ကြာအောင် ရပ်ထားတာ။
  အဲဒီအချိန်မှာ CPU ကို တခြား thread တွေ သုံးလို့ရတယ်။
why_use: >-
  ခဏစောင့်ဖို့၊ loop ထဲမှာ CPU အကုန် မစားအောင် အနားပေးဖို့ သုံးတယ်။
related: [GetTickCount64, QueryPerformanceCounter]
pitfalls:
  - "Sleep(0) က အိပ်တာ မဟုတ်ဘူး — ကိုယ့်နဲ့ priority တူတဲ့ အသင့် thread ရှိရင် CPU လွှဲပေးပြီး ချက်ချင်း ပြန်လာတယ်။ မရှိရင် ဆက်ပြေးတယ်။"
  - "Sleep(INFINITE) ဆိုရင် thread က ထာဝရ ရပ်သွားတယ်။ ကိုယ်တိုင် ပြန်နှိုးလို့ မရဘူး၊ main thread မှာ မသုံးနဲ့။"
  - "သတ်မှတ်ချိန်ထက် ပိုကြာနိုင်တယ်၊ အတိအကျ မဟုတ်ဘူး။ GUI thread မှာ Sleep ရင် window က အေးခဲသွားတယ် (message မကိုင်နိုင်လို့)။"
keywords: [sleep, စောင့်, delay, ရပ်ထား]
last_updated: "2026-12-30"
---

## Prototype

```c
VOID Sleep(
  DWORD dwMilliseconds
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| dwMilliseconds | DWORD | ရပ်ထားမယ့် ကြာချိန် (millisecond)။ `0` = CPU လွှဲပေး၊ `INFINITE` = ထာဝရ ရပ် |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### dwMilliseconds တန်ဖိုးများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `0` | `0x0` | အလှည့် လွှဲပေးပြီး ချက်ချင်း ပြန် |
| `INFINITE` | `0xFFFFFFFF` | အမြဲ အိပ် (မနိုးဘူး) |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |

## Return value

ဘာမှ ပြန်မပေးဘူး (`VOID`)။ ကျတယ်ဆိုတာ မရှိဘူး။

## Example

```c
printf("start\n");
Sleep(1000);          /* ၁ စက္ကန့် စောင့် */
printf("1 second later\n");
```

## တိုက်ခိုက်သူတွေ ဘယ်လိုသုံးလဲ (Malicious usage)

အချိန်စောင့်တဲ့ API ကို sandbox evasion မှာ သုံးတယ် — malware က run ပြီး ချက်ချင်း မလုပ်ဘဲ မိနစ်အတော်ကြာ စောင့်နေလိုက်ရင် အချိန်တိုတိုပဲ စစ်ဆေးတဲ့ sandbox က ဘာမှမဖြစ်ဘူးလို့ ထင်ပြီး လွှတ်ပေးလိုက်နိုင်တယ် (Time Based Evasion, T1497.003)။ C2 ကို ဆက်သွယ်တဲ့ အကြိမ်တွေကြား အချိန်ခြားထားပြီး သတိမထားမိအောင် လုပ်တာမျိုးလည်း ရှိတယ်။

ကာကွယ်သူကြည့်ရမှာ — run ပြီးတာနဲ့ အကြာကြီး ဘာမှမလုပ်ဘဲ စောင့်နေတဲ့ process၊ Sysmon Event 1 (ProcessCreate) နောက်မှာ network ဆက်သွယ်မှု နောက်ကျမှ ပေါ်လာတာမျိုးပါ။

ကာကွယ်ရန် — sandbox မှာ sleep ကို အရှိန်မြှင့်/ကျော်ပေးတဲ့ setting ဖွင့်ထားပြီး စောင့်နေတဲ့ process ကိုလည်း သံသယထားပါ။
