---
name: NtReleaseSemaphore
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Semaphore လက်မှတ် ပြန်ထည့်ပေးတယ် — count တက်သွားပြီး စောင့်နေတဲ့ thread နိုးတယ်။ ReleaseSemaphore ရဲ့ NT version။"
why_use: "NT layer ကနေ သွားချင်တဲ့အခါ။ တစ်ခါတည်း လက်မှတ် အများကြီး ပြန်ထည့်လို့လည်း ရတယ်။"
related: [NtCreateSemaphore, NtWaitForSingleObject]
pitfalls:
  - "Documented alternative: ReleaseSemaphore — documented၊ ပုံမှန်ဆို အဲဒါပဲ။"
  - "Count က MaximumCount ကျော်သွားရင် STATUS_SEMAPHORE_LIMIT_EXCEEDED (0xC0000047) ကျပြီး ဘာမှ မပြောင်းဘူး။"
  - "ReleaseCount က 0 ဒါမှမဟုတ် အနှုတ် ဖြစ်လို့မရဘူး။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwReleaseSemaphore ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ (ntdll ထဲမှာ နှစ်ခုလုံး တူညီတဲ့ stub ကို ညွှန်တယ်)။"
keywords: [undocumented, ntdll, release semaphore]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtReleaseSemaphore(
  HANDLE SemaphoreHandle,
  LONG   ReleaseCount,
  PLONG  PreviousCount
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| SemaphoreHandle | <span class="sal sal-in">[in]</span> | HANDLE | Semaphore ရဲ့ handle |
| ReleaseCount | <span class="sal sal-in">[in]</span> | LONG | ပြန်ထည့်မယ့် လက်မှတ် အရေအတွက် (ပုံမှန် 1) |
| PreviousCount | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PLONG | မထည့်ခင် count ပြန်ရေးပေးတယ်၊ မလိုရင် NULL |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### ReleaseCount — ဥပမာ

| Name | Hex | Meaning |
|---|---|---|
| `1` | `1` | ပုံမှန် — တစ်ယောက် ပြီးသွားလို့ တစ်နေရာ လွတ်တယ် |
| `N` | `N` | တစ်ခါတည်း N နေရာ ဖွင့်ပေးတယ် |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `LONG` | 32-bit အပေါင်း/အနှုတ် ကိန်း |
| `PLONG` | LONG variable ရဲ့ လိပ်စာ — အရင်တန်ဖိုး ပြန်ရေးပေးဖို့၊ မလိုရင် NULL |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ 0 = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း (0xC.../0x8...) = error။ Win32 error code နဲ့ မတူဘူး — NT_SUCCESS(status) နဲ့ စစ်ရတယ် |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | ပြန်ထည့်ပြီးပြီ |
| 0xC0000047 STATUS_SEMAPHORE_LIMIT_EXCEEDED | MaximumCount ကျော်သွားမယ် |
| 0xC000000D STATUS_INVALID_PARAMETER | ReleaseCount မမှန်ဘူး |
| 0xC0000022 STATUS_ACCESS_DENIED | SEMAPHORE_MODIFY_STATE access မပါဘူး |

## Example

```c
LONG prev;
NTSTATUS st = NtReleaseSemaphore(hSem, 1, &prev);
```
