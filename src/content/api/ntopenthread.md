---
name: NtOpenThread
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: >-
  OpenThread ရဲ့ NT version။ CLIENT_ID နဲ့ thread handle ယူတယ်။
why_use: >-
  Win32 ကျော်ချင်တဲ့အခါ။ ပုံမှန်ဆို OpenThread ပဲ။
related: [NtOpenProcess, NtClose]
pitfalls:
  - "Documented alternative: OpenThread။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwOpenThread ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ။"
keywords: [undocumented, ntdll, thread handle]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtOpenThread(
  PHANDLE            ThreadHandle,
  ACCESS_MASK        DesiredAccess,
  POBJECT_ATTRIBUTES ObjectAttributes,
  PCLIENT_ID         ClientId
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ThreadHandle | <span class="sal sal-out">[out]</span> | PHANDLE | ဖွင့်ရတဲ့ thread ရဲ့ handle ဒီထဲ ထည့်ပေးတယ် (OUT) |
| DesiredAccess | <span class="sal sal-in">[in]</span> | ACCESS_MASK | THREAD_* access rights |
| ObjectAttributes | <span class="sal sal-in">[in]</span> | POBJECT_ATTRIBUTES | OBJECT_ATTRIBUTES struct — နာမည် (UNICODE_STRING), root directory ရဲ့ handle, attributes တွေ စုထားတာ။ Beginner အတွက်: InitializeObjectAttributes() နဲ့ ပြင်ဆင်ရတယ် |
| ClientId | <span class="sal sal-in">[in]</span> | PCLIENT_ID | UniqueThread = TID |

## Values

**[dwDesiredAccess (THREAD_*), Standard rights, OBJECT_ATTRIBUTES.Attributes Values →](/gwapi/api/ntopenthread/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`ThreadHandle`** — thread ရဲ့ handle။ ရတဲ့နေရာ: CreateThread / OpenThread (NT ဆို NtOpenThread)။ လိုတဲ့အခွင့်: တောင်းထားတဲ့ THREAD_* access အတွင်းပဲ။
- **`ObjectAttributes`** — ပစ္စည်း ရဲ့ handle။ ရတဲ့နေရာ: သက်ဆိုင်ရာ create/open API။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `PHANDLE` | Handle handle ထည့်ပေးမယ့် variable ရဲ့ လိပ်စာ (pointer)။ API က အဲဒီနေရာမှာ နံပါတ်အသစ် ရေးပေးတယ် (OUT) |
| `ACCESS_MASK` | ဘာလုပ်ခွင့် တောင်းတယ်ဆိုတဲ့ bit တွေ စုထားတဲ့ ကိန်း။ ဥပမာ PROCESS_VM_READ | PROCESS_QUERY_INFORMATION လို OR နဲ့ ပေါင်းပေးရတယ် |
| `POBJECT_ATTRIBUTES` | NT API မှာ ပစ္စည်းနာမည်နဲ့ attribute တွေ စုပေးတဲ့ struct ရဲ့ လိပ်စာ။ InitializeObjectAttributes() နဲ့ ပြင်ဆင်ရတယ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |
| **Struct** | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ ဥပမာ PROCESS_INFORMATION ထဲမှာ handle နဲ့ PID ပါတယ်။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |
| **Access rights** | လက်မှတ် (handle) ယူတဲ့အချိန်မှာ တောင်းတဲ့ လုပ်ခွင့်တွေ။ တောင်းထားတာထက် ပိုလုပ်လို့ မရဘူး။ လိုတာပဲ တောင်းရင် အောင်မြင်ဖို့ ပိုများတယ် |
| **TID** | Thread ID၊ thread တစ်ခုချင်းစီရဲ့ နံပါတ် |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ် |
| 0xC0000022 STATUS_ACCESS_DENIED | Access မလောက်ဘူး။ Protected process / privilege လိုတာ ဖြစ်နိုင်တယ် |
| 0xC0000034 STATUS_OBJECT_NAME_NOT_FOUND | အဲဒီ TID မရှိဘူး |
