---
name: NtRaiseException
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Exception တစ်ခု ကိုယ်တိုင် ထုတ်တယ် — hardware fault မဟုတ်ဘဲ software ကနေ exception ပစ်တာ။ RaiseException အောက်က NT function။"
why_use: "Exception record နဲ့ context ကို အပြည့်အစုံ ထိန်းချင်တဲ့အခါ။ SEH mechanism ရဲ့ အခြေခံ။"
related: [NtContinue, NtCallbackReturn]
pitfalls:
  - "Documented alternative: RaiseException — documented၊ ပုံမှန်ဆို အဲဒါပဲ။"
  - "FirstChance=TRUE ဆို debugger က အရင် မြင်တယ် — handler တွေ မတိုင်ခင်။"
  - "Handler က EXCEPTION_CONTINUE_EXECUTION ပြန်ရင် ဒီ function က STATUS_SUCCESS နဲ့ ပြန်လာတယ်။ Handler မရှိရင် process သေတတ်တယ်။"
  - "ExceptionCode က NTSTATUS ပုံစံ — Win32 exception code တွေနဲ့ တူတယ် (0xC0000005 = access violation စသည်)။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwRaiseException ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ (ntdll ထဲမှာ နှစ်ခုလုံး တူညီတဲ့ stub ကို ညွှန်တယ်)။"
keywords: [undocumented, ntdll, raise exception, seh]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtRaiseException(
  PEXCEPTION_RECORD ExceptionRecord,
  PCONTEXT          Context,
  BOOLEAN           FirstChance
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ExceptionRecord | <span class="sal sal-in">[in]</span> | PEXCEPTION_RECORD | Exception အသေးစိတ် — code, flag, parameter တွေ |
| Context | <span class="sal sal-in">[in]</span> | PCONTEXT | Exception ဖြစ်တဲ့နေရာရဲ့ register အခြေအနေ |
| FirstChance | <span class="sal sal-in">[in]</span> | BOOLEAN | TRUE ဆို debugger ကို အရင် အသိပေး |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### EXCEPTION_RECORD field များ

| Name | Hex | Meaning |
|---|---|---|
| `ExceptionCode` | `NTSTATUS` | ဥပမာ 0xC0000005 access violation, 0xE06D7363 C++ exception |
| `ExceptionFlags` | `ULONG` | EXCEPTION_NONCONTINUABLE (0x1) ဆို ဆက်သွားလို့မရဘူး |
| `ExceptionAddress` | `PVOID` | ဖြစ်တဲ့နေရာ လိပ်စာ |
| `NumberParameters / ExceptionInformation[]` | `ULONG / ULONG_PTR[]` | အပို parameter တွေ (အများဆုံး 15) |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `PCONTEXT` | CONTEXT struct ရဲ့ လိပ်စာ — thread ရဲ့ register တွေ (RIP, RSP စသည်) ဓာတ်ပုံရိုက်ထားသလို စုထားတာ |
| `BOOLEAN` | 1-byte ဟုတ်/မဟုတ်။ Win32 BOOL (4-byte) နဲ့ မတူဘူး — TRUE=1, FALSE=0 |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ 0 = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း (0xC.../0x8...) = error။ Win32 error code နဲ့ မတူဘူး — NT_SUCCESS(status) နဲ့ စစ်ရတယ် |
| `Struct` | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Handler က ကိုင်တွယ်ပြီး ဆက်သွားခွင့် ပေးတယ် |
| 0xC0000025 STATUS_NONCONTINUABLE_EXCEPTION | ဆက်သွားလို့မရတဲ့ exception ကို ဆက်သွားဖို့ ကြိုးစားတယ် |

## Example

```c
EXCEPTION_RECORD rec = {0};
rec.ExceptionCode = 0xE0000001; // ကိုယ်ပိုင် code
CONTEXT ctx = {0};
ctx.ContextFlags = CONTEXT_FULL;
RtlCaptureContext(&ctx);
NTSTATUS st = NtRaiseException(&rec, &ctx, TRUE);
```
