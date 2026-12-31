---
name: NtCreateMutant
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Mutex (NT အခေါ် mutant) ဆောက်တယ် — တစ်ချိန်တည်းမှာ thread တစ်ယောက်ပဲ ဝင်ခွင့်ရတဲ့ အခန်းသော့လို။ CreateMutexW အောက်က NT function။"
why_use: "NT namespace နာမည်နဲ့ ဆောက်ချင်တဲ့အခါ / NT layer ကနေ သွားချင်တဲ့အခါ။"
related: [NtReleaseMutant, NtCreateEvent, NtWaitForSingleObject]
pitfalls:
  - "Documented alternative: CreateMutexW — documented၊ ပုံမှန်ဆို အဲဒါပဲ။"
  - "Mutex က ပိုင်ရှင် thread ရှိတယ် — ပိုင်ရှင်ကပဲ release လုပ်လို့ရတယ်၊ တခြား thread က release လုပ်ရင် STATUS_MUTANT_NOT_OWNED ကျတယ်။ Event/semaphore နဲ့ ဒါ ကွာတယ်။"
  - "ပိုင်ရှင် thread က release မလုပ်ဘဲ သေသွားရင် စောင့်နေတဲ့သူ STATUS_ABANDONED_WAIT_0 (0x80) နဲ့ နိုးတယ် — data ပျက်နေနိုင်လို့ သတိထား။"
  - "တူညီတဲ့ thread က ထပ်ပြီး wait လုပ်ရင် count တက်တယ် — release လည်း အဲဒီအကြိမ်ရေ ပြန်လုပ်ရတယ်။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwCreateMutant ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ (ntdll ထဲမှာ နှစ်ခုလုံး တူညီတဲ့ stub ကို ညွှန်တယ်)။"
keywords: [undocumented, ntdll, mutant, mutex, lock, သော့]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtCreateMutant(
  PHANDLE            MutantHandle,
  ACCESS_MASK        DesiredAccess,
  POBJECT_ATTRIBUTES ObjectAttributes,
  BOOLEAN            InitialOwner
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| MutantHandle | <span class="sal sal-out">[out]</span> | PHANDLE | ဆောက်ရတဲ့ mutex ရဲ့ handle ဒီထဲ ထည့်ပေးတယ် (OUT) |
| DesiredAccess | <span class="sal sal-in">[in]</span> | ACCESS_MASK | တောင်းတဲ့ အခွင့် — MUTANT_ALL_ACCESS ဒါမှမဟုတ် SYNCHRONIZE |
| ObjectAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | POBJECT_ATTRIBUTES | နာမည်နဲ့ attribute၊ နာမည်မလိုရင် NULL |
| InitialOwner | <span class="sal sal-in">[in]</span> | BOOLEAN | TRUE ဆို ဆောက်တဲ့ thread က ချက်ချင်း ပိုင်ရှင် ဖြစ်သွားမယ် |

## Values

**[DesiredAccess (MUTANT_*), ObjectAttributes.Attributes (OBJ_*) Values →](/gwapi/api/ntcreatemutant/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `PHANDLE` | Handle handle ထည့်ပေးမယ့် variable ရဲ့ လိပ်စာ (pointer)။ API က အဲဒီနေရာမှာ နံပါတ်အသစ် ရေးပေးတယ် (OUT) |
| `ACCESS_MASK` | ဘာလုပ်ခွင့် တောင်းတယ်ဆိုတဲ့ bit တွေ စုထားတဲ့ ကိန်း။ OR (\\|) နဲ့ ပေါင်းပေးရတယ် |
| `POBJECT_ATTRIBUTES` | NT API မှာ ပစ္စည်းနာမည်နဲ့ attribute တွေ စုပေးတဲ့ struct ရဲ့ လိပ်စာ။ InitializeObjectAttributes() နဲ့ ပြင်ဆင်ရတယ်။ နာမည်မလိုရင် NULL / ObjectName NULL |
| `BOOLEAN` | 1-byte ဟုတ်/မဟုတ်။ Win32 BOOL (4-byte) နဲ့ မတူဘူး — TRUE=1, FALSE=0 |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ 0 = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း (0xC.../0x8...) = error။ Win32 error code နဲ့ မတူဘူး — NT_SUCCESS(status) နဲ့ စစ်ရတယ် |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | ဆောက်ပြီးပြီ |
| 0x40000000 STATUS_OBJECT_NAME_EXISTS | နာမည်တူ ရှိပြီးသား (OBJ_OPENIF) — InitialOwner က အကျိုးမဝင်ဘူး |
| 0xC0000035 STATUS_OBJECT_NAME_COLLISION | နာမည်တူ ရှိပြီးသား |

## Example

```c
HANDLE hMutex;
NTSTATUS st = NtCreateMutant(&hMutex, MUTANT_ALL_ACCESS, NULL, FALSE);
// သုံးမယ်ဆို NtWaitForSingleObject(hMutex, FALSE, NULL)
// ပြီးရင် NtReleaseMutant(hMutex, NULL)
```
