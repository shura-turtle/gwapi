---
name: NtCreateFile
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: >-
  CreateFileW အောက်က NT function။ ဖိုင်/device ဖွင့်/ဆောက်တယ်။ Path က NT path ပုံစံ (\??\C:\...) နဲ့ ပေးရတာ ကွာတယ်။
why_use: >-
  NT path, device, EA စတဲ့ အသေးစိတ် ထိန်းချင်တဲ့အခါ။ ပုံမှန်ဆို CreateFileW ပဲ။
related: [NtOpenFile, NtReadFile]
pitfalls:
  - "Documented alternative: CreateFileW။"
  - "UNICODE_STRING: Length (bytes, null မပါ), MaximumLength, Buffer — RtlInitUnicodeString နဲ့ ပြင်ဆင်။"
  - "SYNCHRONIZE access + FILE_SYNCHRONOUS_IO_NONALERT မပါရင် နောက်ပိုင်း read/write မှာ ပြဿနာတက်တတ်တယ်။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwCreateFile ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ။"
keywords: [undocumented, ntdll, create file, object_attributes, unicode_string]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtCreateFile(
  PHANDLE            FileHandle,
  ACCESS_MASK        DesiredAccess,
  POBJECT_ATTRIBUTES ObjectAttributes,
  PIO_STATUS_BLOCK   IoStatusBlock,
  PLARGE_INTEGER     AllocationSize,
  ULONG              FileAttributes,
  ULONG              ShareAccess,
  ULONG              CreateDisposition,
  ULONG              CreateOptions,
  PVOID              EaBuffer,
  ULONG              EaLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| FileHandle | <span class="sal sal-out">[out]</span> | PHANDLE | ဖွင့်ရတဲ့ ဖိုင်ရဲ့ handle ဒီထဲ ထည့်ပေးတယ် (OUT) |
| DesiredAccess | <span class="sal sal-in">[in]</span> | ACCESS_MASK | FILE_GENERIC_READ စသဖြင့် + SYNCHRONIZE ထည့်ဖို့ မမေ့နဲ့ |
| ObjectAttributes | <span class="sal sal-in">[in]</span> | POBJECT_ATTRIBUTES | OBJECT_ATTRIBUTES struct — နာမည် (UNICODE_STRING), root directory ရဲ့ handle, attributes တွေ စုထားတာ။ Beginner အတွက်: InitializeObjectAttributes() နဲ့ ပြင်ဆင်ရတယ်။ ObjectName က UNICODE_STRING NT path |
| IoStatusBlock | <span class="sal sal-out">[out]</span> | PIO_STATUS_BLOCK | ရလဒ် အသေးစိတ် — Information field က FILE_CREATED / FILE_OPENED စသဖြင့် ပြောတယ် |
| AllocationSize | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PLARGE_INTEGER | ပုံမှန် NULL |
| FileAttributes | <span class="sal sal-in">[in]</span> | ULONG | FILE_ATTRIBUTE_NORMAL စသဖြင့် |
| ShareAccess | <span class="sal sal-in">[in]</span> | ULONG | FILE_SHARE_READ စသဖြင့် |
| CreateDisposition | <span class="sal sal-in">[in]</span> | ULONG | FILE_OPEN / FILE_CREATE / FILE_OVERWRITE_IF စသဖြင့် |
| CreateOptions | <span class="sal sal-in">[in]</span> | ULONG | FILE_SYNCHRONOUS_IO_NONALERT စသဖြင့် |
| EaBuffer / EaLength | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PVOID / ULONG | Extended attributes — ပုံမှန် NULL / 0 |

## Values

**[DesiredAccess (FILE_*), ShareAccess, CreateDisposition (FILE_*), CreateOptions (FILE_*), IoStatusBlock.Information Values →](/gwapi/api/ntcreatefile/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`FileHandle`** — ဖိုင် ရဲ့ handle။ ရတဲ့နေရာ: CreateFileW (NT ဆို NtCreateFile/NtOpenFile)။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ GENERIC_READ/GENERIC_WRITE အတွင်းပဲ။
- **`ObjectAttributes`** — ပစ္စည်း ရဲ့ handle။ ရတဲ့နေရာ: သက်ဆိုင်ရာ create/open API။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `PHANDLE` | Handle handle ထည့်ပေးမယ့် variable ရဲ့ လိပ်စာ (pointer)။ API က အဲဒီနေရာမှာ နံပါတ်အသစ် ရေးပေးတယ် (OUT) |
| `ACCESS_MASK` | ဘာလုပ်ခွင့် တောင်းတယ်ဆိုတဲ့ bit တွေ စုထားတဲ့ ကိန်း။ ဥပမာ PROCESS_VM_READ | PROCESS_QUERY_INFORMATION လို OR နဲ့ ပေါင်းပေးရတယ် |
| `POBJECT_ATTRIBUTES` | NT API မှာ ပစ္စည်းနာမည်နဲ့ attribute တွေ စုပေးတဲ့ struct ရဲ့ လိပ်စာ။ InitializeObjectAttributes() နဲ့ ပြင်ဆင်ရတယ် |
| `PIO_STATUS_BLOCK` | NT I/O API က အခြေအနေနဲ့ ဖတ်/ရေးရတဲ့ byte အရေအတွက် ပြန်ရေးပေးတဲ့ struct ရဲ့ လိပ်စာ |
| `PLARGE_INTEGER` | 64-bit ကိန်း (LARGE_INTEGER) ရဲ့ လိပ်စာ — ဖိုင်အရွယ်၊ file pointer လို ကြီးတဲ့ကိန်းတွေ |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `PVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer) |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |
| **Struct** | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ ဥပမာ PROCESS_INFORMATION ထဲမှာ handle နဲ့ PID ပါတယ်။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ် |
| 0xC0000022 STATUS_ACCESS_DENIED | Access မလောက်ဘူး။ Protected process / privilege လိုတာ ဖြစ်နိုင်တယ် |
| 0xC0000034 STATUS_OBJECT_NAME_NOT_FOUND | ဖိုင်မရှိဘူး |
| 0xC0000035 STATUS_OBJECT_NAME_COLLISION | FILE_CREATE နဲ့ ရှိပြီးသားဖိုင် ဆောက်မိတယ် |
