---
name: InitializeCriticalSection
dll: kernel32.dll
header: synchapi.h
category: synchronization
status: documented
min_windows: Windows XP+
summary: >-
  Critical section ဆိုတာ ကိုယ့် process ထဲက thread တွေအကြားပဲ သုံးတဲ့
  သော့။ Mutex ထက် အများကြီး မြန်တယ်၊ ဘာလို့လဲဆိုတော့ kernel ဆီ
  သွားစရာမလိုဘဲ user-mode မှာတင် အလုပ်လုပ်လို့။ ဒီ API က အဲဒီ
  CRITICAL_SECTION structure ကို စသုံးဖို့ ပြင်ဆင်တာ။
why_use: >-
  Process တစ်ခုထဲက thread တွေ shared variable / list / counter ကို
  တစ်ပြိုင်တည်း မကိုင်မိအောင် ကာကွယ်ဖို့ အသုံးအများဆုံး နည်းပဲ။
  Process အချင်းချင်းအတွက်တော့ သုံးလို့မရဘူး၊ အဲဒါဆို mutex လိုတယ်။
related: [EnterCriticalSection, LeaveCriticalSection, DeleteCriticalSection, CreateMutexW]
pitfalls:
  - "Initialize မလုပ်ဘဲ Enter လုပ်ရင် crash ဖြစ်မယ်။ သုံးမယ့် thread တွေ မစခင် တစ်ခါ initialize လုပ်ထားရတယ်။"
  - "သုံးပြီးသား critical section ကို ထပ် initialize လုပ်ရင် အခြေအနေ ပျက်သွားမယ်။"
  - "ဒီ API က ကျတယ်လို့ မရှိဘူး၊ ဒါပေမယ့် memory မလုံလောက်ရင် exception တက်နိုင်တယ်။ InitializeCriticalSectionAndSpinCount ဆိုတဲ့ spin count ပါ သတ်မှတ်လို့ရတဲ့ ပုံစံလည်း ရှိတယ်။"
keywords: [critical section, lock, thread, synchronization, initialize]
last_updated: "2026-12-30"
---

## Prototype

```c
void InitializeCriticalSection(
  LPCRITICAL_SECTION lpCriticalSection
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| lpCriticalSection | LPCRITICAL_SECTION | ပြင်ဆင်မယ့် `CRITICAL_SECTION` structure ရဲ့ pointer။ ကိုယ့် program က memory ပေးထားရတယ် |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### Spin count တန်ဖိုးများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `0` | `0x0` | Spin မလုပ်ဘူး |
| `4000 (ပုံမှန် အကြံပြု)` | `0xFA0` | InitializeCriticalSectionAndSpinCount မှာ သုံးတတ်တယ် |
| `0x80000000 bit` | `0x80000000` | Preallocate event (spin count နဲ့ OR လုပ်) |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCRITICAL_SECTION` | Critical section (thread တစ်ချိန်တည်း တစ်ခုပဲ ဝင်ခွင့်) struct ရဲ့ လိပ်စာ |
| **Pointer** | memory ထဲက နေရာလိပ်စာ။ Data ကိုယ်တိုင်မဟုတ်၊ data ရှိတဲ့နေရာ။ အိမ်လိပ်စာစာရွက်လိုပဲ — စာရွက်က အိမ်မဟုတ်ဘူး |

## Return value

Return value မရှိဘူး (`void`)။ ပုံမှန်အားဖြင့် မကျဘူး၊ ဒါပေမယ့် memory မလုံလောက်တဲ့ အခြေအနေမှာ exception (`STATUS_NO_MEMORY`) တက်နိုင်တယ်။

## Example

```c
CRITICAL_SECTION cs;
InitializeCriticalSection(&cs);
/* ... thread တွေ EnterCriticalSection(&cs) သုံးနိုင်ပြီ ... */
DeleteCriticalSection(&cs);
```
