---
name: NtReadFile
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: >-
  ReadFile ရဲ့ NT version။ ဖိုင်/device ကနေ data ဖတ်တယ်။ Async I/O, APC, event သုံးမျိုးလုံး ထိန်းနိုင်တယ်။
why_use: >-
  Async / APC I/O လိုတဲ့အခါ။ ပုံမှန်ဆို ReadFile ပဲ။
related: [NtWriteFile, NtCreateFile]
pitfalls:
  - "Documented alternative: ReadFile။"
  - "IO_STATUS_BLOCK: Status + Information နှစ်ခုပါတယ် — Information က byte အရေအတွက်။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwReadFile ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ။"
keywords: [undocumented, ntdll, read file, io_status_block]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtReadFile(
  HANDLE           FileHandle,
  HANDLE           Event,
  PIO_APC_ROUTINE  ApcRoutine,
  PVOID            ApcContext,
  PIO_STATUS_BLOCK IoStatusBlock,
  PVOID            Buffer,
  ULONG            Length,
  PLARGE_INTEGER   ByteOffset,
  PULONG           Key
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| FileHandle | <span class="sal sal-in">[in]</span> | HANDLE | ဖတ်မယ့်ဖိုင်ရဲ့ handle — NtCreateFile / NtOpenFile ကရတာ |
| Event | <span class="sal sal-in">[in]</span> | HANDLE | Async ပြီးရင် signal လုပ်မယ့် event၊ sync ဆို NULL |
| ApcRoutine / ApcContext | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PIO_APC_ROUTINE / PVOID | APC callback — ပုံမှန် NULL |
| IoStatusBlock | <span class="sal sal-out">[out]</span> | PIO_STATUS_BLOCK | Information = တကယ်ဖတ်ရတဲ့ byte အရေအတွက် |
| Buffer | <span class="sal sal-out">[out]</span> | PVOID | လက်ခံမယ့် buffer |
| Length | <span class="sal sal-in">[in]</span> | ULONG | ဖတ်မယ့် byte အရေအတွက် |
| ByteOffset | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PLARGE_INTEGER | ဘယ်နေရာက စဖတ်မလဲ။ NULL ဆိုရင် လက်ရှိ position |
| Key | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PULONG | ပုံမှန် NULL |

## Values

**[Return value Values →](/gwapi/api/ntreadfile/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`FileHandle`** — ဖိုင် ရဲ့ handle။ ရတဲ့နေရာ: NtOpenFile။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ GENERIC_READ/GENERIC_WRITE အတွင်းပဲ။
- **`Event`** — ပစ္စည်း ရဲ့ handle။ ရတဲ့နေရာ: သက်ဆိုင်ရာ create/open API။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `PVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer) |
| `PIO_STATUS_BLOCK` | NT I/O API က အခြေအနေနဲ့ ဖတ်/ရေးရတဲ့ byte အရေအတွက် ပြန်ရေးပေးတဲ့ struct ရဲ့ လိပ်စာ |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `PLARGE_INTEGER` | 64-bit ကိန်း (LARGE_INTEGER) ရဲ့ လိပ်စာ — ဖိုင်အရွယ်၊ file pointer လို ကြီးတဲ့ကိန်းတွေ |
| `PULONG` | ULONG variable ရဲ့ လိပ်စာ — အဖြေရေးပေးဖို့ |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |
| **Callback** | ကိုယ်ရေးထားတဲ့ function ကို Windows က အချိန်တန်ရင် ပြန်ခေါ်ပေးတာ။ ကိုယ်က လိပ်စာပေးထား၊ Windows က ခေါ်တယ် |
| **APC** | Asynchronous Procedure Call၊ thread ရဲ့ အလုပ်တန်းစီထဲ function တစ်ခု ထည့်ပေးတာ။ Thread က alertable wait ရောက်မှ run တယ် |
| **Context** | thread ရဲ့ CPU register တန်ဖိုးတွေ အကုန်စုထားတာ။ Thread ရပ်ထားတုန်း ဘယ်နေရာရောက်နေလဲ သိဖို့/ပြောင်းဖို့ သုံးတယ် |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ် |
| 0x00000103 STATUS_PENDING | Async I/O စထားတယ်၊ မပြီးသေးဘူး |
| 0xC0000011 STATUS_END_OF_FILE | ဖိုင်ဆုံးသွားပြီ |
| 0xC0000008 STATUS_INVALID_HANDLE | handle မှားတယ် / ပိတ်ပြီးသား |
