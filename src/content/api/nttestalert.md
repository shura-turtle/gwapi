---
name: NtTestAlert
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "ကိုယ့် thread မှာ pending alert/APC ရှိလား စစ်ပြီး ရှိရင် ချက်ချင်း လုပ်ဆောင်တယ်။ Win32 equivalent မရှိဘူး။"
why_use: "Alertable wait မဝင်ဘဲ APC တွေကို လုပ်ဆောင်ချင်တဲ့အခါ — ntdll အတွင်းပိုင်းနဲ့ အဆင့်မြင့် code တွေမှာ သုံးတယ်။"
related: [NtAlertThread, NtDelayExecution, NtQueueApcThread]
pitfalls:
  - "Documented alternative: SleepEx(0, TRUE) — documented နည်းနဲ့ APC တွေ လုပ်ဆောင်လို့ရတယ်။"
  - "Parameter မရှိဘူး — ကိုယ့် thread ကိုပဲ စစ်တာ။"
  - "APC လုပ်ဆောင်ရင်း ကိုယ့် code က ကြားဖြတ် ခေါ်ခံရနိုင်တယ် — reentrancy သတိထား။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwTestAlert ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ (ntdll ထဲမှာ နှစ်ခုလုံး တူညီတဲ့ stub ကို ညွှန်တယ်)။"
keywords: [undocumented, ntdll, test alert, apc]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtTestAlert(
  VOID
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| (မရှိ) | VOID | Parameter မပါဘူး — လက်ရှိ thread ကိုပဲ စစ်တယ် |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### Return status အဓိပ္ပာယ်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `STATUS_SUCCESS` | `0x00000000` | Pending alert မရှိဘူး |
| `STATUS_ALERTED` | `0x00000101` | Alert ရှိလို့ လုပ်ဆောင်လိုက်ပြီ |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ 0 = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း (0xC.../0x8...) = error။ Win32 error code နဲ့ မတူဘူး — NT_SUCCESS(status) နဲ့ စစ်ရတယ် |
| `APC` | Asynchronous Procedure Call — thread က alertable wait ထဲ ဝင်တဲ့အခါ ကြားဖြတ် ခေါ်ခံရတဲ့ callback |

## Return value — NTSTATUS

| တန်ဖိုး | အဓိပ္ပာယ် |
|---|---|
| 0x00000000 STATUS_SUCCESS | Pending alert မရှိဘူး |
| 0x00000101 STATUS_ALERTED | Alert/APC လုပ်ဆောင်ပြီးပြီ |

## Example

```c
NTSTATUS st = NtTestAlert();
if (st == STATUS_ALERTED) {
    // pending APC/alert တွေ လုပ်ဆောင်ပြီးသွားပြီ
}
```
