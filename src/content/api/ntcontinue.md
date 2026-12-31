---
name: NtContinue
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Thread ရဲ့ register အခြေအနေ (CONTEXT) ကို သတ်မှတ်ထားတဲ့အတိုင်း ပြန်တင်ပြီး အဲဒီနေရာကနေ ဆက်လုပ်တယ်။ Exception handler ပြီးရင် မူလ code ဆီ ပြန်သွားတာ ဒီနည်းနဲ့ပဲ။"
why_use: "Exception handling အတွင်းပိုင်း၊ debugger၊ hooking/instrumentation မှာ သုံးတယ်။ ပုံမှန် program က တိုက်ရိုက် ခေါ်ခဲတယ်။"
related: [NtRaiseException, NtCallbackReturn, NtGetContextThread]
pitfalls:
  - "Documented alternative: မရှိဘူး — SetThreadContext က တခြား thread အတွက်။ ကိုယ့် thread ကို context ပြောင်းပြီး ဆက်သွားဖို့ ဒါပဲ ရှိတယ်။"
  - "CONTEXT မှားရင် ချက်ချင်း crash တယ် — RIP/RSP မှန်မှ ဆက်သွားလို့ရတယ်။"
  - "အောင်မြင်ရင် ဒီ function က ပြန်မလာဘူး — CONTEXT ထဲက RIP နေရာကနေ ဆက်လုပ်တယ်။"
  - "TestAlert=TRUE ဆို ဆက်မသွားခင် pending APC တွေ အရင် လုပ်ဆောင်တယ်။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwContinue ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ (ntdll ထဲမှာ နှစ်ခုလုံး တူညီတဲ့ stub ကို ညွှန်တယ်)။"
keywords: [undocumented, ntdll, continue, context, exception, register]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtContinue(
  PCONTEXT Context,
  BOOLEAN  TestAlert
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| Context | <span class="sal sal-in">[in]</span> | PCONTEXT | ပြန်တင်မယ့် register အခြေအနေ (CONTEXT struct) |
| TestAlert | <span class="sal sal-in">[in]</span> | BOOLEAN | TRUE ဆို pending APC/alert အရင် လုပ်ဆောင်ပြီးမှ ဆက်သွား |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### CONTEXT field အရေးကြီးတာများ

| Name | Hex | Meaning |
|---|---|---|
| `ContextFlags` | `ULONG` | ဘယ် register တွေ တင်မလဲ (CONTEXT_FULL စသည်) |
| `Rip` | `DWORD64` | ဆက်လုပ်မယ့် instruction လိပ်စာ (x64) |
| `Rsp` | `DWORD64` | Stack pointer |
| `Rax..R15` | `DWORD64` | ယေဘုယျ register တွေ |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `PCONTEXT` | CONTEXT struct ရဲ့ လိပ်စာ — thread ရဲ့ register တွေ (RIP, RSP စသည်) ဓာတ်ပုံရိုက်ထားသလို စုထားတာ |
| `BOOLEAN` | 1-byte ဟုတ်/မဟုတ်။ Win32 BOOL (4-byte) နဲ့ မတူဘူး — TRUE=1, FALSE=0 |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ 0 = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း (0xC.../0x8...) = error။ Win32 error code နဲ့ မတူဘူး — NT_SUCCESS(status) နဲ့ စစ်ရတယ် |
| `APC` | Asynchronous Procedure Call — thread က alertable wait ထဲ ဝင်တဲ့အခါ ကြားဖြတ် ခေါ်ခံရတဲ့ callback |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| — | အောင်မြင်ရင် ပြန်မလာဘူး — CONTEXT.Rip ကနေ ဆက်လုပ်တယ် |
| 0xC0000022 STATUS_ACCESS_DENIED | Context က မမှန်ဘူး / ခွင့်မပြုတဲ့ register ပြောင်းဖို့ ကြိုးစားတယ် |

## Example

```c
// Exception handler ထဲမှာ register ပြင်ပြီး ဆက်သွားတာ
// (handler က ရတဲ့ CONTEXT ကို ပြင်ပြီး return လုပ်ရင်
//  system က NtContinue ကို အလိုအလျောက် ခေါ်ပေးတယ် —
//  တိုက်ရိုက် ခေါ်တာက instrumentation လို အထူးကိစ္စမှာပဲ)
```
