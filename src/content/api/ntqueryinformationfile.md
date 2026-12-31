---
name: NtQueryInformationFile
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: "ဖွင့်ထားတဲ့ ဖိုင်ရဲ့ အချက်အလက် မေးတယ် — အရွယ်၊ အချိန်၊ file ID၊ stream စာရင်း စသဖြင့်။ ဘာမေးမလဲ ဆိုတာ info class က ဆုံးဖြတ်တယ်။"
why_use: "GetFileInformationByHandle မှာ မပါတဲ့ အရာတွေ — stream စာရင်း၊ hard link စာရင်း၊ normalized path၊ ဖိုင်သုံးနေတဲ့ process တွေ စသဖြင့်။"
related: [NtSetInformationFile, NtCreateFile, NtQueryVolumeInformationFile]
pitfalls:
  - "Documented alternative: GetFileInformationByHandle / GetFileInformationByHandleEx — documented ဖြစ်ပြီး အသုံးများတဲ့ class တွေ အကုန်နီးပါး ရတယ်။"
  - "Buffer မလောက်ရင် STATUS_BUFFER_OVERFLOW (0x80000005) / INFO_LENGTH_MISMATCH ပြန်ပြီး IoStatusBlock.Information မှာ လိုတဲ့အရွယ် ပါတတ်တယ် — ကြီးပြီး ပြန်ခေါ်ရတယ်။"
  - "FileNameInformation က ပြန်တဲ့ path က volume-relative (\\folder\\file.txt ပုံစံ) — drive letter မပါဘူး။"
  - "အချိန်တွေက FILETIME ပုံစံ (1601 ကနေ 100-ns unit) — local time မဟုတ်ဘူး၊ UTC။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwQueryInformationFile ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ (ntdll ထဲမှာ နှစ်ခုလုံး တူညီတဲ့ stub ကို ညွှန်တယ်)။"
keywords: [undocumented, ntdll, query file information, file size, stream]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtQueryInformationFile(
  HANDLE                 FileHandle,
  PIO_STATUS_BLOCK       IoStatusBlock,
  PVOID                  FileInformation,
  ULONG                  Length,
  FILE_INFORMATION_CLASS FileInformationClass
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| FileHandle | <span class="sal sal-in">[in]</span> | HANDLE | ဖိုင်/folder ရဲ့ handle |
| IoStatusBlock | <span class="sal sal-out">[out]</span> | PIO_STATUS_BLOCK | ရလဒ် — Information က တကယ် ရေးလိုက်တဲ့ (ဒါမှမဟုတ် လိုတဲ့) byte အရေအတွက် |
| FileInformation | <span class="sal sal-out">[out]</span> | PVOID | အဖြေ ထည့်ပေးမယ့် buffer — class အလိုက် struct ပုံစံကွာတယ် |
| Length | <span class="sal sal-in">[in]</span> | ULONG | Buffer အရွယ်အစား (byte) |
| FileInformationClass | <span class="sal sal-in">[in]</span> | FILE_INFORMATION_CLASS | ဘာမေးမလဲ — အောက်က တန်ဖိုးများ ကြည့် |

## Values

**[FileInformationClass Values →](/gwapi/api/ntqueryinformationfile/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `PIO_STATUS_BLOCK` | NT I/O API က အခြေအနေ (Status) နဲ့ ဖတ်/ရေးရတဲ့ byte အရေအတွက် (Information) ပြန်ရေးပေးတဲ့ struct ရဲ့ လိပ်စာ |
| `PVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer) |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ 0 = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း (0xC.../0x8...) = error။ Win32 error code နဲ့ မတူဘူး — NT_SUCCESS(status) နဲ့ စစ်ရတယ် |
| `Buffer` | Data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် STATUS_BUFFER_TOO_SMALL / INFO_LENGTH_MISMATCH ပြန်တယ် |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | အဖြေ buffer ထဲ ရောက်ပြီ |
| 0x80000005 STATUS_BUFFER_OVERFLOW | Buffer မလောက်ဘူး — တစ်စိတ်တစ်ပိုင်း ပါလာတတ်တယ်၊ ကြီးပြီး ပြန်ခေါ် |
| 0xC0000004 STATUS_INFO_LENGTH_MISMATCH | Buffer အရွယ်အစား မကိုက်ဘူး |
| 0xC0000003 STATUS_INVALID_INFO_CLASS | Class မမှန်ဘူး / ဒီ device မှာ မရဘူး |
| 0xC0000022 STATUS_ACCESS_DENIED | Access မလောက်ဘူး |

## Example

```c
FILE_STANDARD_INFORMATION std;
IO_STATUS_BLOCK iosb;
NTSTATUS st = NtQueryInformationFile(hFile, &iosb, &std,
    sizeof(std), FileStandardInformation);
if (NT_SUCCESS(st)) {
    // std.EndOfFile.QuadPart = ဖိုင်အရွယ် (byte)
    // std.NumberOfLinks, std.Directory
}
```
