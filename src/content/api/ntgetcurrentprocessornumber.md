---
name: NtGetCurrentProcessorNumber
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-process-thread
status: undocumented
min_windows: Windows Server 2003+ (NT 5.2+)
summary: "လက်ရှိ thread က ဘယ် CPU core ပေါ်မှာ run နေလဲ ဆိုတဲ့ နံပါတ် ပြန်ပေးတယ်။ GetCurrentProcessorNumber ရဲ့ NT version။"
why_use: "Per-CPU data structure တွေ သုံးတဲ့အခါ၊ performance တိုင်းတဲ့အခါ ဘယ် core မှာလဲ သိချင်ရင်။"
related: [NtYieldExecution, NtQueryPerformanceCounter]
pitfalls:
  - "Documented alternative: GetCurrentProcessorNumber / GetCurrentProcessorNumberEx (group ပါ) — documented၊ ပုံမှန်ဆို အဲဒါပဲ။"
  - "ဒီနံပါတ်က ချက်ချင်း ဟောင်းသွားနိုင်တယ် — thread က တခြား core ကို ရွှေ့သွားနိုင်တယ်။ Hint အဖြစ်ပဲ သုံး။"
  - "Processor group (64 core ထက်များ) မှာ group နံပါတ် မပါဘူး — Ex version လိုတယ်။"
  - "NTSTATUS မဟုတ်ဘူး — ULONG နံပါတ် တိုက်ရိုက် ပြန်တယ်။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwGetCurrentProcessorNumber ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ (ntdll ထဲမှာ နှစ်ခုလုံး တူညီတဲ့ stub ကို ညွှန်တယ်)။"
keywords: [undocumented, ntdll, processor number, cpu core]
last_updated: "2026-12-30"
---

## Prototype

```c
ULONG NtGetCurrentProcessorNumber(
  VOID
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| (မရှိ) | VOID | Parameter မပါဘူး |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### Return တန်ဖိုး

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `0..N-1` | `ULONG` | လက်ရှိ CPU core နံပါတ် (group အတွင်း) |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |

## Return value

| တန်ဖိုး | အဓိပ္ပာယ် |
|---|---|
| ULONG | လက်ရှိ core နံပါတ် — error မရှိဘူး |

## Example

```c
ULONG cpu = NtGetCurrentProcessorNumber();
// cpu က hint ပဲ — နောက် instruction မှာ ပြောင်းသွားနိုင်တယ်
```
