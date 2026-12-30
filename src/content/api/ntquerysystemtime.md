---
name: NtQuerySystemTime
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "စနစ်ရဲ့ လက်ရှိ အချိန် (UTC) ကို ဖတ်တယ်။ GetSystemTimeAsFileTime အောက်က NT function — 1601 ကနေ 100-nanosecond unit နဲ့ ပြန်တယ်။"
why_use: "NT layer ကနေ သွားချင်တဲ့အခါ။ FILETIME နဲ့ ပုံစံတူတူပဲ။"
related: [NtSetSystemTime, NtQueryPerformanceCounter]
pitfalls:
  - "Documented alternative: GetSystemTimeAsFileTime / GetSystemTimePreciseAsFileTime — documented၊ ပုံမှန်ဆို အဲဒါပဲ။"
  - "UTC အချိန် — local time မဟုတ်ဘူး။ ပြချင်ရင် timezone ပြောင်းရတယ်။"
  - "ဒီနာရီက user/admin က ပြောင်းလို့ရတယ် — ကြာချိန် တိုင်းဖို့ မသုံးနဲ့ (performance counter သုံး)။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwQuerySystemTime ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ (ntdll ထဲမှာ နှစ်ခုလုံး တူညီတဲ့ stub ကို ညွှန်တယ်)။"
keywords: [undocumented, ntdll, system time, utc, filetime, အချိန်]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtQuerySystemTime(
  PLARGE_INTEGER SystemTime
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| SystemTime | PLARGE_INTEGER | လက်ရှိ UTC အချိန် (1601-01-01 ကနေ 100-ns unit) ပြန်ရေးပေးတယ် (OUT) |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုး ပုံစံ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `SystemTime.QuadPart` | `100-ns unit` | 1601 ကနေ ရေတွက်တာ — FILETIME နဲ့ တူတယ် |
| `Unix time ပြောင်း` | `QuadPart/10000000 - 11644473600` | 1970 ကနေ second |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `PLARGE_INTEGER` | 64-bit ကိန်း (LARGE_INTEGER) ရဲ့ လိပ်စာ — ဖိုင်အရွယ်၊ အချိန် (100-ns unit) လို ကြီးတဲ့ကိန်းတွေ |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ 0 = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း (0xC.../0x8...) = error။ Win32 error code နဲ့ မတူဘူး — NT_SUCCESS(status) နဲ့ စစ်ရတယ် |

## Return value — NTSTATUS

| တန်ဖိုး | အဓိပ္ပာယ် |
|---|---|
| 0x00000000 STATUS_SUCCESS | ဖတ်ပြီးပြီ — လက်တွေ့မှာ အမြဲ အောင်မြင်တယ် |

## Example

```c
LARGE_INTEGER now;
NtQuerySystemTime(&now);
ULONGLONG unixSec = now.QuadPart / 10000000ULL - 11644473600ULL;
```
