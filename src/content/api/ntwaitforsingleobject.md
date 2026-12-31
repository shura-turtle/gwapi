---
name: NtWaitForSingleObject
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: >-
  WaitForSingleObject ရဲ့ NT version။ Object (thread/process/event) signal ဖြစ်တဲ့ထိ စောင့်တယ်။ Timeout ကို 100-nanosecond unit နဲ့ ပေးရတာ ကွာတယ်။
why_use: >-
  Alertable wait လိုတဲ့အခါ (APC run ဖို့) သုံးတယ်။ ပုံမှန်ဆို WaitForSingleObject ပဲ။
related: [NtClose]
pitfalls:
  - "Documented alternative: WaitForSingleObject / WaitForSingleObjectEx။"
  - "Timeout unit မှားတာ အဖြစ်များတယ် — millisecond မဟုတ်ဘူး၊ 100ns။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwWaitForSingleObject ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ။"
keywords: [undocumented, ntdll, wait, alertable]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtWaitForSingleObject(
  HANDLE         Handle,
  BOOLEAN        Alertable,
  PLARGE_INTEGER Timeout
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| Handle | <span class="sal sal-in">[in]</span> | HANDLE | စောင့်မယ့် object ရဲ့ handle |
| Alertable | <span class="sal sal-inout">[in, out]</span> | BOOLEAN | TRUE ဆိုရင် APC ဝင်လာရင် wait ကနေ ထွက်တယ် |
| Timeout | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PLARGE_INTEGER | NULL = အဆုံးမရှိ စောင့်၊ negative = relative (100ns unit), positive = absolute time |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### Return value — NTSTATUS အဖြေများ

| Name | Hex | Meaning |
|---|---|---|
| `STATUS_SUCCESS / STATUS_WAIT_0` | `0x00000000` | စောင့်နေတဲ့ဟာ ပြီးသွားပြီ |
| `STATUS_ABANDONED_WAIT_0` | `0x00000080` | Mutex ပိုင်ရှင် သေသွားတယ် (abandoned) |
| `STATUS_USER_APC` | `0x000000C0` | User APC ကြောင့် နိုးလာတယ် |
| `STATUS_ALERTED` | `0x00000101` | Thread ကို alert လုပ်လိုက်လို့ နိုးလာတယ် |
| `STATUS_TIMEOUT` | `0x00000102` | အချိန်ကုန်သွားပြီ |

Timeout က `PLARGE_INTEGER` နဲ့ 100-nanosecond unit နဲ့ ပေးရတယ်။ အနုတ် ဆိုရင် အခုကနေ ဘယ်လောက်ကြာ၊ အပေါင်း ဆိုရင် အချိန်အတိအကျ။ `NULL` ဆိုရင် မပြီးမချင်း စောင့်။

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`Handle`** — ပစ္စည်း ရဲ့ handle။ ရတဲ့နေရာ: သက်ဆိုင်ရာ create/open API။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `PLARGE_INTEGER` | 64-bit ကိန်း (LARGE_INTEGER) ရဲ့ လိပ်စာ — ဖိုင်အရွယ်၊ file pointer လို ကြီးတဲ့ကိန်းတွေ |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |
| **APC** | Asynchronous Procedure Call၊ thread ရဲ့ အလုပ်တန်းစီထဲ function တစ်ခု ထည့်ပေးတာ။ Thread က alertable wait ရောက်မှ run တယ် |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ် |
| 0x00000102 STATUS_TIMEOUT | Timeout ပြည့်သွားတယ် |
| 0x000000C0 STATUS_USER_APC | APC ဝင်လာလို့ wait ပြတ်သွားတယ် |
| 0xC0000008 STATUS_INVALID_HANDLE | handle မှားတယ် / ပိတ်ပြီးသား |
