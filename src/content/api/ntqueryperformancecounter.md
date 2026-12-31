---
name: NtQueryPerformanceCounter
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "အတိကျဆုံး နာရီ (performance counter) ကို ဖတ်တယ် — code ဘယ်လောက်ကြာလဲ တိုင်းဖို့ သုံးတဲ့ stopwatch။ QueryPerformanceCounter အောက်က NT function။"
why_use: "Frequency ကိုပါ တစ်ခါတည်း ရတယ် (Win32 မှာ သီးသန့် ခေါ်ရတယ်)။ NT layer ကနေ သွားချင်တဲ့အခါ။"
related: [NtQuerySystemTime, NtDelayExecution]
pitfalls:
  - "Documented alternative: QueryPerformanceCounter + QueryPerformanceFrequency — documented၊ ပုံမှန်ဆို အဲဒါပဲ။"
  - "Counter တန်ဖိုးတစ်ခုတည်းက အဓိပ္ပာယ် မရှိဘူး — နှစ်ခါ ဖတ်ပြီး ကွာခြားချက်ကို frequency နဲ့ စားမှ second ရတယ်။"
  - "Frequency က boot လုပ်ထားတဲ့ တလျှောက်လုံး မပြောင်းဘူး — တစ်ခါ ဖတ်ထားရင် လုံလောက်တယ်။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwQueryPerformanceCounter ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ (ntdll ထဲမှာ နှစ်ခုလုံး တူညီတဲ့ stub ကို ညွှန်တယ်)။"
keywords: [undocumented, ntdll, performance counter, timer, stopwatch, အချိန်တိုင်း]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtQueryPerformanceCounter(
  PLARGE_INTEGER PerformanceCounter,
  PLARGE_INTEGER PerformanceFrequency
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| PerformanceCounter | <span class="sal sal-out">[out]</span> | PLARGE_INTEGER | လက်ရှိ counter တန်ဖိုး ပြန်ရေးပေးတယ် (OUT) |
| PerformanceFrequency | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PLARGE_INTEGER | တစ်စက္ကန့်မှာ counter ဘယ်လောက် တက်လဲ၊ မလိုရင် NULL |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တွက်ပုံ

| Name | Hex | Meaning |
|---|---|---|
| `elapsed_seconds` | `(end-start)/frequency` | ကြာချိန် (second) |
| `elapsed_ms` | `(end-start)*1000/frequency` | ကြာချိန် (millisecond) |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `PLARGE_INTEGER` | 64-bit ကိန်း (LARGE_INTEGER) ရဲ့ လိပ်စာ — ဖိုင်အရွယ်၊ အချိန် (100-ns unit) လို ကြီးတဲ့ကိန်းတွေ |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ 0 = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း (0xC.../0x8...) = error။ Win32 error code နဲ့ မတူဘူး — NT_SUCCESS(status) နဲ့ စစ်ရတယ် |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | ဖတ်ပြီးပြီ — လက်တွေ့မှာ အမြဲ အောင်မြင်တယ် |

## Example

```c
LARGE_INTEGER start, end, freq;
NtQueryPerformanceCounter(&start, &freq);
// ... တိုင်းချင်တဲ့ အလုပ် ...
NtQueryPerformanceCounter(&end, NULL);
double ms = (double)(end.QuadPart - start.QuadPart) * 1000.0
          / (double)freq.QuadPart;
```
