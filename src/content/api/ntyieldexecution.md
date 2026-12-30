---
name: NtYieldExecution
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "ကိုယ့် CPU အချိန်အပိုင်းကို တခြား thread ကို ပေးလိုက်တယ် — “ငါ ခဏ နားမယ်၊ တခြားသူ လုပ်ပါ” လို့ ပြောတာ။ SwitchToThread / YieldProcessor နဲ့ ဆင်တယ်။"
why_use: "Spin-wait လုပ်နေရင်း CPU ကို အလဟဿ မစားဘဲ တခြား thread ကို အခွင့်ပေးချင်တဲ့အခါ။"
related: [NtDelayExecution, NtGetCurrentProcessorNumber]
pitfalls:
  - "Documented alternative: SwitchToThread — documented၊ ပုံမှန်ဆို အဲဒါပဲ။"
  - "တခြား အဆင်သင့် thread မရှိရင် ဘာမှ မဖြစ်ဘဲ ချက်ချင်း ပြန်လာတယ် (STATUS_NO_YIELD_PERFORMED) — အိပ်တာ မဟုတ်ဘူး။"
  - "ကြာကြာ စောင့်ရမယ့် အလုပ်မှာ yield loop မလုပ်နဲ့ — event/wait သုံးတာ ပိုကောင်းတယ်။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwYieldExecution ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ (ntdll ထဲမှာ နှစ်ခုလုံး တူညီတဲ့ stub ကို ညွှန်တယ်)။"
keywords: [undocumented, ntdll, yield, switch thread]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtYieldExecution(
  VOID
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| (မရှိ) | VOID | Parameter မပါဘူး |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### Return status

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `STATUS_SUCCESS` | `0x00000000` | တခြား thread ကို ပေးလိုက်ပြီ |
| `STATUS_NO_YIELD_PERFORMED` | `0x40000024` | ပေးစရာ thread မရှိလို့ ဘာမှ မဖြစ်ဘူး |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ 0 = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း (0xC.../0x8...) = error။ Win32 error code နဲ့ မတူဘူး — NT_SUCCESS(status) နဲ့ စစ်ရတယ် |

## Return value — NTSTATUS

| တန်ဖိုး | အဓိပ္ပာယ် |
|---|---|
| 0x00000000 STATUS_SUCCESS | Yield လုပ်ပြီးပြီ |
| 0x40000024 STATUS_NO_YIELD_PERFORMED | အဆင်သင့် တခြား thread မရှိဘူး |

## Example

```c
while (!readyFlag) {
    NtYieldExecution(); // CPU ကို တခြားသူ ပေးပြီး စောင့်
}
```
