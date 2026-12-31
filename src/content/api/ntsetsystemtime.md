---
name: NtSetSystemTime
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "စနစ် နာရီကို သတ်မှတ်အချိန်သို့ ပြောင်းတယ်။ SetSystemTime အောက်က NT function — admin privilege (SeSystemtimePrivilege) လိုတယ်။"
why_use: "NT layer ကနေ သွားချင်တဲ့အခါ။ အရင်အချိန်ကိုပါ ပြန်ပေးတယ်။"
related: [NtQuerySystemTime, NtAdjustPrivilegesToken]
pitfalls:
  - "Documented alternative: SetSystemTime — documented၊ ပုံမှန်ဆို အဲဒါပဲ။"
  - "SeSystemtimePrivilege ကို enable လုပ်ထားရမယ် (admin တောင် မူလက disable ဖြစ်နေတတ်တယ်) — မဟုတ်ရင် STATUS_PRIVILEGE_NOT_HELD ကျတယ်။"
  - "အချိန် ပေးရတာ UTC — local time ပေးမိရင် နာရီ လွဲသွားတယ်။"
  - "စနစ်နာရီ ပြောင်းတာက log, certificate, Kerberos စတာတွေ ထိခိုက်နိုင်တယ် — သတိထား။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwSetSystemTime ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ (ntdll ထဲမှာ နှစ်ခုလုံး တူညီတဲ့ stub ကို ညွှန်တယ်)။"
keywords: [undocumented, ntdll, set system time, clock, နာရီပြောင်း]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtSetSystemTime(
  PLARGE_INTEGER SystemTime,
  PLARGE_INTEGER PreviousTime
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| SystemTime | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PLARGE_INTEGER | သတ်မှတ်မယ့် UTC အချိန် (1601 ကနေ 100-ns unit)၊ NULL ဆို မပြောင်းဘဲ အရင်အချိန်ပဲ ယူ |
| PreviousTime | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PLARGE_INTEGER | မပြောင်းခင် အချိန် ပြန်ရေးပေးတယ်၊ မလိုရင် NULL |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### လိုတဲ့ privilege

| Name | Hex | Meaning |
|---|---|---|
| `SeSystemtimePrivilege` | `12 (LUID)` | Token ထဲမှာ ရှိပြီး enable လုပ်ထားရမယ် |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `PLARGE_INTEGER` | 64-bit ကိန်း (LARGE_INTEGER) ရဲ့ လိပ်စာ — ဖိုင်အရွယ်၊ အချိန် (100-ns unit) လို ကြီးတဲ့ကိန်းတွေ |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ 0 = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း (0xC.../0x8...) = error။ Win32 error code နဲ့ မတူဘူး — NT_SUCCESS(status) နဲ့ စစ်ရတယ် |
| `Privilege` | အထူးခွင့် (ဥပမာ SeDebugPrivilege)။ Token ထဲမှာ ရှိပေမဲ့ enable လုပ်ထားမှ သုံးလို့ရတယ် |
| `Token` | Process/thread ရဲ့ လုံခြုံရေး လက်မှတ် — ဘယ်သူ၊ ဘာ privilege ရှိလဲ ဆိုတာ ပါတယ် |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | ပြောင်းပြီးပြီ |
| 0xC0000061 STATUS_PRIVILEGE_NOT_HELD | SeSystemtimePrivilege မရှိဘူး / enable မလုပ်ထားဘူး |

## Example

```c
// အရင် NtAdjustPrivilegesToken နဲ့ SeSystemtimePrivilege enable လုပ်
LARGE_INTEGER newTime, oldTime;
NtQuerySystemTime(&newTime);
newTime.QuadPart += 3600LL * 10000000LL; // 1 နာရီ ရှေ့တိုး
NTSTATUS st = NtSetSystemTime(&newTime, &oldTime);
```
