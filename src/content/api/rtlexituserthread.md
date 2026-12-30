---
name: RtlExitUserThread
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "လက်ရှိ thread ကို ပြီးဆုံးစေတယ် — thread start function က return ပြန်ရင် ntdll က ဒါကိုပဲ ခေါ်တာ။ ExitThread အောက်က helper။"
why_use: "Thread ကို နေရာကနေ တိုက်ရိုက် ထွက်ချင်တဲ့အခါ။ ပုံမှန်ဆို start function က return ပြန်တာက အရှင်းဆုံး။"
related: [RtlCreateUserThread, NtTerminateThread]
pitfalls:
  - "Documented alternative: ExitThread — documented။ ဒါမှမဟုတ် thread function က return ပြန်တာ (အကောင်းဆုံး)။"
  - "ဒီ function က ပြန်မလာဘူး — thread ပြီးသွားတယ်။ Stack ပေါ်က object တွေ destructor မခေါ်ဘူး (C++ ဆို သတိထား)။"
  - "နောက်ဆုံး thread ဆိုရင် process ပါ ပြီးသွားတယ်။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး (အချို့ Rtl* က winternl.h မှာ တစ်စိတ်တစ်ပိုင်း ပါတယ်)။ Zw* အတွဲ မရှိဘူး — ဒါက syscall မဟုတ်ဘဲ ntdll ထဲက user-mode helper ပဲ။ Signature/struct ကို phnt နဲ့ တိုက်စစ်ပါ။"
keywords: [undocumented, ntdll, rtl, exit user thread, exit thread]
last_updated: "2026-12-30"
---

## Prototype

```c
VOID RtlExitUserThread(
  NTSTATUS ExitStatus
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| ExitStatus | NTSTATUS | Thread exit code — GetExitCodeThread နဲ့ ပြန်ဖတ်လို့ရတယ် |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### ExitStatus — ဥပမာ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `0` | `0` | ပုံမှန် ပြီးတယ် |
| `တခြားကိန်း` | `—` | ကိုယ်သတ်မှတ်တဲ့ exit code |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ 0 = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း (0xC.../0x8...) = error။ Win32 error code နဲ့ မတူဘူး — NT_SUCCESS(status) နဲ့ စစ်ရတယ် |

## Return value

| တန်ဖိုး | အဓိပ္ပာယ် |
|---|---|
| VOID | ပြန်မလာဘူး — thread ပြီးသွားတယ် |

## Example

```c
// Thread အလယ်ကနေ တိုက်ရိုက် ထွက်တာ
RtlExitUserThread(0);
// ဒီအောက်က code ဘယ်တော့မှ မရောက်ဘူး
```
