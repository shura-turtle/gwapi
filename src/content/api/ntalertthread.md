---
name: NtAlertThread
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Thread ကို alert ပို့တယ် — alertable wait ထဲ အိပ်နေရင် STATUS_ALERTED နဲ့ နိုးလာတယ်။ Win32 မှာ တိုက်ရိုက် equivalent မရှိဘူး။"
why_use: "Alertable wait (SleepEx(TRUE), WaitForSingleObjectEx) ထဲက thread ကို အပြင်ကနေ နှိုးချင်တဲ့အခါ။ APC mechanism ရဲ့ အစိတ်အပိုင်း။"
related: [NtTestAlert, NtDelayExecution, NtQueueApcThread]
pitfalls:
  - "Documented alternative: တိုက်ရိုက် equivalent မရှိဘူး — ပုံမှန် program မှာ event set လုပ်ပြီး နှိုးတာက ပိုရှင်းတယ်။"
  - "Thread က alertable wait ထဲ မရှိရင် alert က pending ဖြစ်နေပြီး နောက် alertable wait ဝင်မှ ချက်ချင်း နိုးတယ် — ဒါက မမျှော်လင့်တဲ့ အပြုအမူ ဖြစ်တတ်တယ်။"
  - "THREAD_ALERT access လိုတယ်။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwAlertThread ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ (ntdll ထဲမှာ နှစ်ခုလုံး တူညီတဲ့ stub ကို ညွှန်တယ်)။"
keywords: [undocumented, ntdll, alert thread, wake, နှိုး]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtAlertThread(
  HANDLE ThreadHandle
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| ThreadHandle | HANDLE | Alert ပို့မယ့် thread ရဲ့ လက်မှတ်နံပါတ် (THREAD_ALERT access ပါရမယ်) |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### စောင့်နေတဲ့ thread ပြန်ရမယ့် status

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `STATUS_ALERTED` | `0x00000101` | Alert ကြောင့် wait ကနေ နိုးလာတယ် |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ 0 = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း (0xC.../0x8...) = error။ Win32 error code နဲ့ မတူဘူး — NT_SUCCESS(status) နဲ့ စစ်ရတယ် |
| `APC` | Asynchronous Procedure Call — thread က alertable wait ထဲ ဝင်တဲ့အခါ ကြားဖြတ် ခေါ်ခံရတဲ့ callback |

## Return value — NTSTATUS

| တန်ဖိုး | အဓိပ္ပာယ် |
|---|---|
| 0x00000000 STATUS_SUCCESS | Alert ပို့ပြီးပြီ |
| 0xC0000022 STATUS_ACCESS_DENIED | THREAD_ALERT access မပါဘူး |
| 0xC0000008 STATUS_INVALID_HANDLE | Handle မှားတယ် |

## Example

```c
// တခြား thread က alertable wait ထဲမှာ အိပ်နေရင် နှိုးတာ
NTSTATUS st = NtAlertThread(hThread);
```
