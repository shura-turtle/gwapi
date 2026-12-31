---
name: NtDelayExecution
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Thread ကို သတ်မှတ်အချိန်အထိ အိပ်ခိုင်းတယ်။ Sleep/SleepEx အောက်က NT function — အချိန်ကို millisecond မဟုတ်ဘဲ 100-nanosecond unit နဲ့ ပေးရတာ ကွာတယ်။"
why_use: "Millisecond ထက် ပိုတိကျတဲ့ အိပ်ချိန် လိုတဲ့အခါ၊ ဒါမှမဟုတ် absolute အချိန် (ဘယ်အချိန်မှာ နိုး) သတ်မှတ်ချင်တဲ့အခါ။"
related: [NtYieldExecution, NtWaitForSingleObject, NtQueryPerformanceCounter]
pitfalls:
  - "Documented alternative: Sleep (millisecond) / SleepEx (alertable) — documented၊ ပုံမှန်ဆို အဲဒါပဲ။"
  - "အနှုတ်ကိန်း = အခုကနေ ဘယ်လောက်ကြာ (relative)၊ အပေါင်းကိန်း = ဘယ်အချိန်မှာ နိုး (absolute, 1601 ကနေ 100-ns)။ လက္ခဏာ မှားရင် ချက်ချင်း ပြန်လာတာ / အကြာကြီး အိပ်တာ ဖြစ်တတ်တယ်။"
  - "1 millisecond = 10000 (100-ns unit)။ 1 second = 10000000။"
  - "Alertable=TRUE ဆို APC လာရင် STATUS_USER_APC / STATUS_ALERTED နဲ့ စောပြီး နိုးတတ်တယ် — ကျန်တဲ့အချိန် ကိုယ်တိုင် ပြန်တွက်ရတယ်။"
  - "တောင်းတဲ့အချိန် အတိအကျ မဟုတ်ဘူး — timer resolution အလိုက် နောက်ကျတတ်တယ်။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwDelayExecution ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ (ntdll ထဲမှာ နှစ်ခုလုံး တူညီတဲ့ stub ကို ညွှန်တယ်)။"
keywords: [undocumented, ntdll, delay, sleep, အိပ်, စောင့်]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtDelayExecution(
  BOOLEAN        Alertable,
  PLARGE_INTEGER DelayInterval
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| Alertable | <span class="sal sal-in">[in]</span> | BOOLEAN | TRUE ဆို APC/alert လာရင် ကြားဖြတ် နိုးတယ်၊ FALSE ဆို အချိန်ပြည့်မှ နိုးတယ် |
| DelayInterval | <span class="sal sal-in">[in]</span> | PLARGE_INTEGER | အိပ်မယ့် အချိန် (100-ns unit) — အနှုတ် = relative၊ အပေါင်း = absolute |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### DelayInterval — ဥပမာ တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `-10000` | `-10000` | 1 millisecond ကြာ အိပ် |
| `-10000000` | `-10000000` | 1 second ကြာ အိပ် |
| `0` | `0` | ချက်ချင်း ပြန်လာ (yield သဘော) |
| `အပေါင်းကိန်း` | `—` | 1601-01-01 ကနေ ရေတွက်တဲ့ absolute အချိန် ရောက်မှ နိုး |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `BOOLEAN` | 1-byte ဟုတ်/မဟုတ်။ Win32 BOOL (4-byte) နဲ့ မတူဘူး — TRUE=1, FALSE=0 |
| `PLARGE_INTEGER` | 64-bit ကိန်း (LARGE_INTEGER) ရဲ့ လိပ်စာ — ဖိုင်အရွယ်၊ အချိန် (100-ns unit) လို ကြီးတဲ့ကိန်းတွေ |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ 0 = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း (0xC.../0x8...) = error။ Win32 error code နဲ့ မတူဘူး — NT_SUCCESS(status) နဲ့ စစ်ရတယ် |
| `APC` | Asynchronous Procedure Call — thread က alertable wait ထဲ ဝင်တဲ့အခါ ကြားဖြတ် ခေါ်ခံရတဲ့ callback |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | အချိန်ပြည့်လို့ နိုးပြီ |
| 0x000000C0 STATUS_USER_APC | APC ကြောင့် စောနိုးတယ် (Alertable=TRUE) |
| 0x00000101 STATUS_ALERTED | Alert ကြောင့် စောနိုးတယ် |

## Example

```c
LARGE_INTEGER delay;
delay.QuadPart = -5000000; // 500 ms (အနှုတ် = relative)
NTSTATUS st = NtDelayExecution(FALSE, &delay);
```
