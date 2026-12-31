---
name: NtReleaseMutant
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "ကိုယ်ပိုင်ထားတဲ့ mutex ကို လွှတ်ပေးတယ် — စောင့်နေတဲ့ နောက် thread တစ်ယောက် ဝင်ခွင့်ရတယ်။ ReleaseMutex ရဲ့ NT version။"
why_use: "NT layer ကနေ သွားချင်တဲ့အခါ။ အရင် count ကိုပါ ပြန်ပေးတယ်။"
related: [NtCreateMutant, NtWaitForSingleObject]
pitfalls:
  - "Documented alternative: ReleaseMutex — documented၊ ပုံမှန်ဆို အဲဒါပဲ။"
  - "ပိုင်ရှင်မဟုတ်တဲ့ thread က release လုပ်ရင် STATUS_MUTANT_NOT_OWNED (0xC0000046) — Win32 မှာဆို ERROR_NOT_OWNER။"
  - "Recursive ယူထားရင် (wait အကြိမ်ကြိမ်) အဲဒီအကြိမ်ရေ release ပြန်လုပ်မှ တကယ် လွတ်တယ်။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwReleaseMutant ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ (ntdll ထဲမှာ နှစ်ခုလုံး တူညီတဲ့ stub ကို ညွှန်တယ်)။"
keywords: [undocumented, ntdll, release mutant, mutex, unlock]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtReleaseMutant(
  HANDLE MutantHandle,
  PLONG  PreviousCount
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| MutantHandle | <span class="sal sal-in">[in]</span> | HANDLE | Mutex ရဲ့ handle |
| PreviousCount | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PLONG | Release မလုပ်ခင် count ပြန်ရေးပေးတယ် (1 ဆို ဒီတစ်ခါနဲ့ လွတ်ပြီ)၊ မလိုရင် NULL |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### PreviousCount — အဓိပ္ပာယ်

| Name | Hex | Meaning |
|---|---|---|
| `1` | `1` | နောက်ဆုံး ပိုင်ဆိုင်မှု — လွှတ်လိုက်ရင် တခြားသူ ဝင်လို့ရပြီ |
| `>1` | `>1` | Recursive ယူထားတုန်း — ထပ် release လုပ်ရဦးမယ် |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `PLONG` | LONG variable ရဲ့ လိပ်စာ — အရင်တန်ဖိုး ပြန်ရေးပေးဖို့၊ မလိုရင် NULL |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ 0 = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း (0xC.../0x8...) = error။ Win32 error code နဲ့ မတူဘူး — NT_SUCCESS(status) နဲ့ စစ်ရတယ် |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | လွှတ်ပြီးပြီ |
| 0xC0000046 STATUS_MUTANT_NOT_OWNED | ဒီ thread က ပိုင်ရှင် မဟုတ်ဘူး |
| 0xC0000008 STATUS_INVALID_HANDLE | Handle မှားတယ် |

## Example

```c
LONG prev;
NTSTATUS st = NtReleaseMutant(hMutex, &prev);
```
