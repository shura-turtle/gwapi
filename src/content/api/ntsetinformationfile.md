---
name: NtSetInformationFile
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: "ဖွင့်ထားတဲ့ ဖိုင်ရဲ့ အချက်အလက်ကို ပြောင်းတယ် — နာမည်ပြောင်း၊ ဖျက်ဖို့ မှတ်၊ အရွယ်ဖြတ်၊ အချိန်ပြင် စသဖြင့် တစ်ခုတည်းသော function နဲ့ အကုန်လုပ်တယ်။ ဘာပြောင်းမလဲ ဆိုတာ info class က ဆုံးဖြတ်တယ်။"
why_use: "Win32 မှာ မရတဲ့ အရာတွေ — ဥပမာ handle ကနေ တိုက်ရိုက် rename (path ပြန်မလိုဘူး)၊ FileDispositionInformationEx နဲ့ POSIX ပုံစံ ဖျက်တာ၊ valid data length သတ်မှတ်တာ။"
related: [NtQueryInformationFile, NtCreateFile, NtQueryDirectoryFile]
pitfalls:
  - "Documented alternative: အလုပ်အလိုက်: MoveFileExW (rename), DeleteFileW / SetFileInformationByHandle (disposition, basic info, end-of-file) — SetFileInformationByHandle က documented ဖြစ်ပြီး ဒီ function ရဲ့ wrapper ပဲ။"
  - "Class တိုင်းက set လုပ်လို့မရဘူး — query သီးသန့် class ပေးရင် STATUS_INVALID_INFO_CLASS / ACCESS_DENIED ကျတယ်။"
  - "Rename (FileRenameInformation) မှာ RootDirectory + FileName ပေးရတယ်။ FileNameLength က byte အရေအတွက်၊ null မပါ။ အစားထိုးချင်ရင် ReplaceIfExists=TRUE။"
  - "ဖျက်ဖို့ မှတ်တာ (FileDispositionInformation) က ချက်ချင်း မဖျက်ဘူး — handle အကုန် ပိတ်မှ ဖျက်တယ်။ DELETE access နဲ့ ဖွင့်ထားရမယ်။"
  - "အရွယ်ဖြတ်တာ (FileEndOfFileInformation) က data တကယ် ပျောက်တယ် — ပြန်ယူလို့မရဘူး။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwSetInformationFile ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ (ntdll ထဲမှာ နှစ်ခုလုံး တူညီတဲ့ stub ကို ညွှန်တယ်)။"
keywords: [undocumented, ntdll, set file information, rename, delete disposition, နာမည်ပြောင်း]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtSetInformationFile(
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
| FileHandle | <span class="sal sal-in">[in]</span> | HANDLE | ဖိုင်/folder ရဲ့ handle — လိုတဲ့ access နဲ့ ဖွင့်ထားရမယ် (ဖျက်မယ်ဆို DELETE၊ ရေးမယ်ဆို FILE_WRITE_DATA စသည်) |
| IoStatusBlock | <span class="sal sal-out">[out]</span> | PIO_STATUS_BLOCK | ရလဒ် အသေးစိတ် ပြန်ရေးပေးတယ် |
| FileInformation | <span class="sal sal-in">[in]</span> | PVOID | သတ်မှတ်မယ့် တန်ဖိုး ထည့်ထားတဲ့ struct ရဲ့ လိပ်စာ — class အလိုက် ပုံစံကွာတယ် |
| Length | <span class="sal sal-in">[in]</span> | ULONG | Struct အရွယ်အစား (byte) |
| FileInformationClass | <span class="sal sal-in">[in]</span> | FILE_INFORMATION_CLASS | ဘာကို ပြောင်းမလဲ — အောက်က တန်ဖိုးများ ကြည့် |

## Values

**[FileInformationClass Values →](/gwapi/api/ntsetinformationfile/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `PIO_STATUS_BLOCK` | NT I/O API က အခြေအနေ (Status) နဲ့ ဖတ်/ရေးရတဲ့ byte အရေအတွက် (Information) ပြန်ရေးပေးတဲ့ struct ရဲ့ လိပ်စာ |
| `PVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer) |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ 0 = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း (0xC.../0x8...) = error။ Win32 error code နဲ့ မတူဘူး — NT_SUCCESS(status) နဲ့ စစ်ရတယ် |
| `Struct` | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | ပြောင်းပြီးပြီ |
| 0xC0000022 STATUS_ACCESS_DENIED | လိုတဲ့ access မပါဘူး / ဖိုင်က read-only |
| 0xC0000003 STATUS_INVALID_INFO_CLASS | ဒီ class က set လုပ်လို့မရဘူး |
| 0xC0000004 STATUS_INFO_LENGTH_MISMATCH | Struct အရွယ်အစား မကိုက်ဘူး |
| 0xC0000035 STATUS_OBJECT_NAME_COLLISION | Rename target ရှိပြီးသား (ReplaceIfExists=FALSE) |
| 0xC0000101 STATUS_DIRECTORY_NOT_EMPTY | Folder မလွတ်လို့ ဖျက်လို့မရဘူး |

## Example

```c
// ဖွင့်ထားတဲ့ ဖိုင်ကို ပိတ်တဲ့အခါ ဖျက်ဖို့ မှတ်ထားတာ
// (hFile ကို DELETE access နဲ့ ဖွင့်ထားရမယ်)
FILE_DISPOSITION_INFORMATION disp = { TRUE };
IO_STATUS_BLOCK iosb;
NTSTATUS st = NtSetInformationFile(hFile, &iosb, &disp,
    sizeof(disp), FileDispositionInformation);
// handle ပိတ်လိုက်ရင် ဖိုင် ပျောက်သွားတယ်
```
