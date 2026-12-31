---
name: NtCallbackReturn
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Kernel က user-mode callback (ဥပမာ window procedure) ခေါ်ထားတာကို ပြန်ဖြေပြီး kernel ဆီ ပြန်သွားတယ်။ ပုံမှန် program က တိုက်ရိုက် ခေါ်ဖို့ မဟုတ်ဘူး — win32k callback mechanism ရဲ့ အတွင်းပိုင်း။"
why_use: "Reverse engineering / hooking မှာ ဒီ function ကို မြင်ရတတ်လို့ သိထားသင့်တယ်။ ကိုယ်တိုင် ခေါ်ဖို့ မဟုတ်ဘူး။"
related: [NtContinue, NtRaiseException]
pitfalls:
  - "Documented alternative: မရှိဘူး — ဒါက system အတွင်းပိုင်း mechanism။"
  - "Callback context အပြင်က ခေါ်ရင် crash / မမျှော်လင့်တဲ့ အပြုအမူ ဖြစ်တယ် — တိုက်ရိုက် မခေါ်နဲ့။"
  - "ပုံမှန် return မပြန်ဘူး — kernel က မူလ syscall နေရာကနေ ဆက်သွားတယ်။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwCallbackReturn ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ (ntdll ထဲမှာ နှစ်ခုလုံး တူညီတဲ့ stub ကို ညွှန်တယ်)။"
keywords: [undocumented, ntdll, callback return, win32k, kernel callback]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtCallbackReturn(
  PVOID    Result,
  ULONG    ResultLength,
  NTSTATUS Status
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| Result | <span class="sal sal-in">[in]</span> | PVOID | Kernel ကို ပြန်ပေးမယ့် အဖြေ data ရဲ့ လိပ်စာ |
| ResultLength | <span class="sal sal-in">[in]</span> | ULONG | အဖြေ data အရွယ်အစား (byte) |
| Status | <span class="sal sal-in">[in]</span> | NTSTATUS | Callback ရလဒ် အခြေအနေကုဒ် |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### Status — ဥပမာ

| Name | Hex | Meaning |
|---|---|---|
| `STATUS_SUCCESS` | `0x00000000` | Callback အောင်မြင်တယ် |
| `STATUS_UNSUCCESSFUL` | `0xC0000001` | Callback ကျတယ် |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `PVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer) |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ 0 = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း (0xC.../0x8...) = error။ Win32 error code နဲ့ မတူဘူး — NT_SUCCESS(status) နဲ့ စစ်ရတယ် |

## Return value

| Value | Meaning |
|---|---|
| — | ပုံမှန် ပြန်မလာဘူး — kernel က မူလနေရာကနေ ဆက်လုပ်တယ်။ ပြန်လာရင် error status ဖြစ်တတ်တယ် |

## Example

```c
// ပုံမှန် program က တိုက်ရိုက် မခေါ်ရဘူး —
// win32k က user callback ခေါ်ပြီးရင် ntdll အတွင်းပိုင်းက
// NtCallbackReturn(result, length, STATUS_SUCCESS) ခေါ်ပြီး
// kernel ဆီ ပြန်သွားတဲ့ mechanism ကို နားလည်ဖို့ပဲ။
```
