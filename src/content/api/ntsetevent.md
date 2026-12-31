---
name: NtSetEvent
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Event ကို signal အခြေအနေသို့ ပြောင်းတယ် — စောင့်နေတဲ့ thread တွေ နိုးလာတယ်။ SetEvent ရဲ့ NT version။"
why_use: "NT layer ကနေ သွားချင်တဲ့အခါ။ အရင် အခြေအနေကိုပါ သိချင်ရင် ဒါက ပြန်ပေးတယ် (Win32 SetEvent က မပေးဘူး)။"
related: [NtCreateEvent, NtWaitForSingleObject]
pitfalls:
  - "Documented alternative: SetEvent — documented၊ ပုံမှန်ဆို အဲဒါပဲ။"
  - "NotificationEvent (manual-reset) က set လုပ်ပြီးရင် signal ဖြစ်နေဆဲပဲ — NtResetEvent / NtClearEvent နဲ့ ကိုယ်တိုင် ပြန်ပိတ်ရတယ်။"
  - "EVENT_MODIFY_STATE access လိုတယ် — SYNCHRONIZE ပဲ ရှိတဲ့ handle နဲ့ set လုပ်လို့မရဘူး။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwSetEvent ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ (ntdll ထဲမှာ နှစ်ခုလုံး တူညီတဲ့ stub ကို ညွှန်တယ်)။"
keywords: [undocumented, ntdll, set event, signal]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtSetEvent(
  HANDLE EventHandle,
  PLONG  PreviousState
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| EventHandle | <span class="sal sal-in">[in]</span> | HANDLE | Event ရဲ့ handle |
| PreviousState | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PLONG | အရင်က signal ဖြစ်နေလား (1/0) ပြန်ရေးပေးတယ်၊ မလိုရင် NULL |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### PreviousState — ပြန်ရတဲ့ တန်ဖိုး

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0` | အရင်က signal မဖြစ်သေးဘူး |
| `1` | `1` | အရင်ကတည်းက signal ဖြစ်နေပြီ |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `PLONG` | LONG variable ရဲ့ လိပ်စာ — အရင်တန်ဖိုး ပြန်ရေးပေးဖို့၊ မလိုရင် NULL |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ 0 = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း (0xC.../0x8...) = error။ Win32 error code နဲ့ မတူဘူး — NT_SUCCESS(status) နဲ့ စစ်ရတယ် |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Signal လုပ်ပြီးပြီ |
| 0xC0000008 STATUS_INVALID_HANDLE | Handle မှားတယ် / event မဟုတ်ဘူး |
| 0xC0000022 STATUS_ACCESS_DENIED | EVENT_MODIFY_STATE access မပါဘူး |

## Example

```c
LONG prev;
NTSTATUS st = NtSetEvent(hEvent, &prev);
// prev == 0 ဆို ကိုယ်က ပထမဆုံး signal လုပ်လိုက်တာ
```
