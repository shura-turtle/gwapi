---
name: NtCreateSemaphore
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Semaphore ဆောက်တယ် — တစ်ချိန်တည်း ဝင်ခွင့်ရတဲ့ အရေအတွက်ကို ကန့်သတ်တဲ့ လက်မှတ်ရောင်းကောင်တာလို (ဥပမာ တစ်ပြိုင်တည်း 4 ယောက်ပဲ)။ CreateSemaphoreW အောက်က NT function။"
why_use: "NT namespace နာမည်နဲ့ ဆောက်ချင်တဲ့အခါ / NT layer ကနေ သွားချင်တဲ့အခါ။"
related: [NtReleaseSemaphore, NtCreateEvent, NtCreateMutant]
pitfalls:
  - "Documented alternative: CreateSemaphoreW — documented၊ ပုံမှန်ဆို အဲဒါပဲ။"
  - "InitialCount က MaximumCount ထက် ကြီးလို့မရဘူး — STATUS_INVALID_PARAMETER ကျတယ်။"
  - "Mutex နဲ့ မတူဘူး — ပိုင်ရှင် မရှိဘူး၊ ဘယ် thread ကမဆို release လုပ်လို့ရတယ်။ ဒါကြောင့် count မှားလွယ်တယ်။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwCreateSemaphore ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ (ntdll ထဲမှာ နှစ်ခုလုံး တူညီတဲ့ stub ကို ညွှန်တယ်)။"
keywords: [undocumented, ntdll, semaphore, count, ကန့်သတ်]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtCreateSemaphore(
  PHANDLE            SemaphoreHandle,
  ACCESS_MASK        DesiredAccess,
  POBJECT_ATTRIBUTES ObjectAttributes,
  LONG               InitialCount,
  LONG               MaximumCount
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| SemaphoreHandle | <span class="sal sal-out">[out]</span> | PHANDLE | ဆောက်ရတဲ့ semaphore ရဲ့ handle ဒီထဲ ထည့်ပေးတယ် (OUT) |
| DesiredAccess | <span class="sal sal-in">[in]</span> | ACCESS_MASK | တောင်းတဲ့ အခွင့် — SEMAPHORE_ALL_ACCESS ဒါမှမဟုတ် SEMAPHORE_MODIFY_STATE \| SYNCHRONIZE |
| ObjectAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | POBJECT_ATTRIBUTES | နာမည်နဲ့ attribute၊ နာမည်မလိုရင် NULL |
| InitialCount | <span class="sal sal-in">[in]</span> | LONG | အစ လက်မှတ် အရေအတွက် — wait လုပ်လို့ရတဲ့ အကြိမ်ရေ |
| MaximumCount | <span class="sal sal-in">[in]</span> | LONG | အများဆုံး လက်မှတ် အရေအတွက် |

## Values

**[DesiredAccess (SEMAPHORE_*), ObjectAttributes.Attributes (OBJ_*) Values →](/gwapi/api/ntcreatesemaphore/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `PHANDLE` | Handle handle ထည့်ပေးမယ့် variable ရဲ့ လိပ်စာ (pointer)။ API က အဲဒီနေရာမှာ နံပါတ်အသစ် ရေးပေးတယ် (OUT) |
| `ACCESS_MASK` | ဘာလုပ်ခွင့် တောင်းတယ်ဆိုတဲ့ bit တွေ စုထားတဲ့ ကိန်း။ OR (\\|) နဲ့ ပေါင်းပေးရတယ် |
| `POBJECT_ATTRIBUTES` | NT API မှာ ပစ္စည်းနာမည်နဲ့ attribute တွေ စုပေးတဲ့ struct ရဲ့ လိပ်စာ။ InitializeObjectAttributes() နဲ့ ပြင်ဆင်ရတယ်။ နာမည်မလိုရင် NULL / ObjectName NULL |
| `LONG` | 32-bit အပေါင်း/အနှုတ် ကိန်း |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ 0 = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း (0xC.../0x8...) = error။ Win32 error code နဲ့ မတူဘူး — NT_SUCCESS(status) နဲ့ စစ်ရတယ် |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | ဆောက်ပြီးပြီ |
| 0xC000000D STATUS_INVALID_PARAMETER | InitialCount > MaximumCount / အနှုတ်ကိန်း |
| 0x40000000 STATUS_OBJECT_NAME_EXISTS | နာမည်တူ ရှိပြီးသား (OBJ_OPENIF) |

## Example

```c
HANDLE hSem;
NTSTATUS st = NtCreateSemaphore(&hSem, SEMAPHORE_ALL_ACCESS, NULL,
    4, 4); // တစ်ပြိုင်တည်း 4 ယောက်ပဲ ဝင်ခွင့်
```
